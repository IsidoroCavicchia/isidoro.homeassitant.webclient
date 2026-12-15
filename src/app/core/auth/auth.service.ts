import { HttpClient, HttpParams } from '@angular/common/http';
import { computed, DOCUMENT, inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { AUTH_CONFIG } from './auth.config';
import { readStorage, writeStorage } from '../utils/storage';
import { codeChallengeS256, randomString } from './pkce';

interface TokenResponse {
  readonly access_token: string;
  readonly id_token?: string;
  readonly expires_in: number;
  readonly token_type: string;
}

interface Session {
  readonly accessToken: string;
  readonly idToken?: string;
  readonly expiresAt: number;
}

export interface UserProfile {
  readonly sub: string;
  readonly name?: string;
  readonly preferred_username?: string;
  readonly username?: string;
  readonly email?: string;
  /** Image encodée en data URI (scope `image`). */
  readonly image?: string;
  readonly picture?: string;
}

export interface Account {
  readonly session: Session;
  readonly user: UserProfile;
}

/** Réponse de `GET /api/account` (GetUserResponse). */
interface AccountResponse {
  readonly id: string;
  readonly username: string;
  readonly lastConnect: string;
  readonly image?: string;
  readonly email?: string;
}

interface StoredAuth {
  readonly active: string | null;
  readonly accounts: readonly Account[];
}

interface LoginOptions {
  /** Force l'écran de connexion pour ajouter un autre compte. */
  readonly addAccount?: boolean;
}

export interface AuthCallbackMessage {
  readonly type: 'isidoro-auth-callback';
  readonly code: string | null;
  readonly state: string | null;
  readonly error: string | null;
}

const ACCOUNTS_KEY = 'auth.accounts';
const PKCE_KEY = 'auth.pkce';
const RETURN_URL_KEY = 'auth.returnUrl';
const SILENT_TIMEOUT_MS = 10_000;

const CLAIM_URI = 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/';
const IMAGE_CLAIM = /(image|picture|avatar|photo)$/i;

function decodeJwt(token: string | undefined): Record<string, unknown> {
  try {
    const payload = token?.split('.')[1];
    if (!payload) {
      return {};
    }
    const binary = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
    const json = new TextDecoder().decode(Uint8Array.from(binary, (char) => char.charCodeAt(0)));
    return JSON.parse(json) as Record<string, unknown>;
  } catch {
    return {};
  }
}

function firstString(raw: Record<string, unknown>, ...keys: string[]): string | undefined {
  for (const key of keys) {
    const value = raw[key];
    if (typeof value === 'string' && value) {
      return value;
    }
  }
  return undefined;
}

/** Uniformise les noms de claims (OIDC standard ou mapping .NET) et ignore les valeurs absentes. */
function toUserClaims(raw: Record<string, unknown>): Partial<UserProfile> {
  const imageKey = Object.keys(raw).find((key) => IMAGE_CLAIM.test(key));
  const fullName = [raw['given_name'], raw['family_name']]
    .filter((part): part is string => typeof part === 'string' && !!part)
    .join(' ');
  const claims: Partial<Record<keyof UserProfile, string | undefined>> = {
    sub: firstString(raw, 'sub', `${CLAIM_URI}nameidentifier`),
    name: firstString(raw, 'name', 'unique_name', `${CLAIM_URI}name`) ?? (fullName || undefined),
    preferred_username: firstString(raw, 'preferred_username'),
    username: firstString(raw, 'username'),
    email: firstString(raw, 'email', `${CLAIM_URI}emailaddress`),
    image: imageKey ? firstString(raw, imageKey) : undefined,
  };
  return Object.fromEntries(Object.entries(claims).filter(([, value]) => value !== undefined));
}

function isAccount(value: unknown): value is Account {
  const { session, user } = (value ?? {}) as { session?: Partial<Session>; user?: Partial<UserProfile> };
  return (
    typeof session?.accessToken === 'string' &&
    typeof session.expiresAt === 'number' &&
    typeof user?.sub === 'string'
  );
}

function isStoredAuth(value: unknown): value is StoredAuth {
  const accounts = (value as { accounts?: unknown } | null)?.accounts;
  return Array.isArray(accounts) && accounts.every(isAccount);
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly config = inject(AUTH_CONFIG);
  private readonly document = inject(DOCUMENT);

  private readonly stored = readStorage<StoredAuth>(
    ACCOUNTS_KEY,
    { active: null, accounts: [] },
    isStoredAuth,
  );
  private readonly _accounts = signal<readonly Account[]>(this.stored.accounts);
  private readonly activeSub = signal<string | null>(
    typeof this.stored.active === 'string' ? this.stored.active : null,
  );
  private renewTimer: ReturnType<typeof setTimeout> | undefined;

  readonly accounts = this._accounts.asReadonly();
  readonly activeAccount = computed(
    () => this._accounts().find((account) => account.user.sub === this.activeSub()) ?? null,
  );
  readonly user = computed(() => this.activeAccount()?.user ?? null);
  readonly isAuthenticated = computed(() => {
    const session = this.activeAccount()?.session;
    return !!session && session.expiresAt > Date.now();
  });
  readonly accessToken = computed(() =>
    this.isAuthenticated() ? this.activeAccount()!.session.accessToken : null,
  );

  constructor() {
    if (this.isAuthenticated()) {
      this.scheduleRenewal();
      void this.refreshUser();
    }
  }

  login(returnUrl = '/', options: LoginOptions = {}): Promise<void> {
    sessionStorage.setItem(RETURN_URL_KEY, returnUrl);
    return this.redirectToAuthorize(options);
  }

  addAccount(returnUrl = '/'): Promise<void> {
    return this.login(returnUrl, { addAccount: true });
  }

  /** Active un compte déjà connecté ; renouvelle ou redemande une connexion si son jeton a expiré. */
  async switchAccount(sub: string): Promise<void> {
    const account = this._accounts().find((candidate) => candidate.user.sub === sub);
    if (!account || sub === this.activeSub()) {
      return;
    }
    clearTimeout(this.renewTimer);
    this.setState(this._accounts(), sub);
    if (account.session.expiresAt > Date.now()) {
      this.scheduleRenewal();
      void this.refreshUser();
    } else if (!(await this.renew(sub))) {
      await this.login(this.router.url);
    }
  }

  /** Retire un compte de ce navigateur. */
  removeAccount(sub: string): void {
    if (sub === this.activeSub()) {
      this.logout();
      return;
    }
    this.setState(
      this._accounts().filter((account) => account.user.sub !== sub),
      this.activeSub(),
    );
  }

  /** Échange le code reçu sur /callback contre des jetons puis revient à la page demandée. */
  async completeLogin(params: URLSearchParams): Promise<void> {
    const error = params.get('error');
    if (error) {
      throw new Error(params.get('error_description') ?? error);
    }
    await this.exchangeCode(params.get('code'), params.get('state'));
    const returnUrl = sessionStorage.getItem(RETURN_URL_KEY) ?? '/';
    sessionStorage.removeItem(RETURN_URL_KEY);
    await this.router.navigateByUrl(returnUrl, { replaceUrl: true });
  }

  /** Déconnecte le compte actif ; l'IdP n'est déconnecté que lorsqu'il ne reste aucun compte. */
  logout(): void {
    const active = this.activeAccount();
    const remaining = this._accounts().filter((account) => account !== active);
    clearTimeout(this.renewTimer);
    if (remaining.length > 0) {
      this.setState(remaining, null);
      void this.switchAccount(remaining[0].user.sub);
      return;
    }
    const idToken = active?.session.idToken;
    this.clear();
    const params = new URLSearchParams({
      post_logout_redirect_uri: this.config.postLogoutRedirectUri,
      client_id: this.config.clientId,
    });
    if (idToken) {
      params.set('id_token_hint', idToken);
    }
    this.document.defaultView!.location.assign(`${this.config.authority}/connect/logout?${params}`);
  }

  /** Renouvellement silencieux via un iframe (prompt=none) : aucun refresh token n'est requis. */
  async renew(expectedSub = this.activeSub() ?? undefined): Promise<boolean> {
    const view = this.document.defaultView;
    if (!view) {
      return false;
    }
    const url = await this.prepareAuthorizeUrl({ silent: true });
    const iframe = this.document.createElement('iframe');
    iframe.hidden = true;
    iframe.setAttribute('aria-hidden', 'true');
    iframe.tabIndex = -1;

    try {
      const message = await new Promise<AuthCallbackMessage>((resolve, reject) => {
        const timeout = setTimeout(
          () => reject(new Error('Silent renew timeout')),
          SILENT_TIMEOUT_MS,
        );
        const listener = (event: MessageEvent<AuthCallbackMessage>) => {
          if (
            event.origin !== view.location.origin ||
            event.data?.type !== 'isidoro-auth-callback'
          ) {
            return;
          }
          clearTimeout(timeout);
          view.removeEventListener('message', listener);
          resolve(event.data);
        };
        view.addEventListener('message', listener);
        iframe.src = url;
        this.document.body.appendChild(iframe);
      });
      if (message.error) {
        throw new Error(message.error);
      }
      await this.exchangeCode(message.code, message.state, expectedSub);
      return true;
    } catch {
      return false;
    } finally {
      iframe.remove();
    }
  }

  private async redirectToAuthorize(options: LoginOptions): Promise<void> {
    this.document.defaultView!.location.assign(await this.prepareAuthorizeUrl(options));
  }

  private async prepareAuthorizeUrl(
    options: LoginOptions & { readonly silent?: boolean },
  ): Promise<string> {
    const verifier = randomString(48);
    const state = randomString(16);
    sessionStorage.setItem(PKCE_KEY, JSON.stringify({ verifier, state }));
    const params = new URLSearchParams({
      response_type: 'code',
      client_id: this.config.clientId,
      redirect_uri: this.config.redirectUri,
      scope: this.config.scope,
      state,
      code_challenge: await codeChallengeS256(verifier),
      code_challenge_method: 'S256',
    });
    if (options.silent) {
      params.set('prompt', 'none');
    } else if (options.addAccount) {
      params.set('prompt', 'login');
    } else {
      const user = this.user();
      const hint = user?.preferred_username ?? user?.username ?? user?.email;
      if (hint) {
        params.set('login_hint', hint);
      }
    }
    return `${this.config.authority}/connect/authorize?${params}`;
  }

  private async exchangeCode(
    code: string | null,
    state: string | null,
    expectedSub?: string,
  ): Promise<void> {
    const stored = sessionStorage.getItem(PKCE_KEY);
    sessionStorage.removeItem(PKCE_KEY);
    const pkce = stored ? (JSON.parse(stored) as { verifier: string; state: string }) : null;
    if (!code || !pkce || pkce.state !== state) {
      throw new Error('Réponse d’authentification invalide');
    }
    const body = new HttpParams()
      .set('grant_type', 'authorization_code')
      .set('client_id', this.config.clientId)
      .set('code', code)
      .set('redirect_uri', this.config.redirectUri)
      .set('code_verifier', pkce.verifier);
    const token = await firstValueFrom(
      this.http.post<TokenResponse>(`${this.config.authority}/connect/token`, body.toString(), {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      }),
    );
    const session: Session = {
      accessToken: token.access_token,
      idToken: token.id_token,
      expiresAt: Date.now() + token.expires_in * 1000,
    };
    const user = await this.fetchUser(session);
    if (expectedSub && user.sub !== expectedSub) {
      throw new Error('Compte inattendu');
    }
    const account: Account = { session, user };
    const accounts = this._accounts();
    const exists = accounts.some((candidate) => candidate.user.sub === user.sub);
    this.setState(
      exists
        ? accounts.map((candidate) => (candidate.user.sub === user.sub ? account : candidate))
        : [...accounts, account],
      user.sub,
    );
    this.scheduleRenewal();
  }

  /** Fusionne les claims des jetons et de userinfo, puis complète avec l'API (`/api/account`) : image et nom d'utilisateur. */
  private async fetchUser(session: Session): Promise<UserProfile> {
    const headers = { Authorization: `Bearer ${session.accessToken}` };
    const fromUserinfo = await firstValueFrom(
      this.http.get<Record<string, unknown>>(`${this.config.authority}/connect/userinfo`, { headers }),
    ).catch(() => ({}));
    const user = {
      ...toUserClaims(decodeJwt(session.accessToken)),
      ...toUserClaims(decodeJwt(session.idToken)),
      ...toUserClaims(fromUserinfo),
    };
    if (!user.sub) {
      throw new Error('Identifiant utilisateur introuvable');
    }

    const response = await firstValueFrom(
      this.http.get<AccountResponse | AccountResponse[]>(`${this.config.apiUrl}/api/account`, {
        headers,
        params: { id: user.sub },
      }),
    ).catch(() => null);
    const account = Array.isArray(response)
      ? (response.find((candidate) => candidate.id === user.sub) ?? response[0])
      : response;
    return {
      ...user,
      sub: user.sub,
      ...(account?.username && { username: account.username }),
      ...(account?.email && { email: account.email }),
      ...(account?.image && { image: account.image }),
    };
  }

  private async refreshUser(): Promise<void> {
    const active = this.activeAccount();
    if (!active) {
      return;
    }
    try {
      const user = await this.fetchUser(active.session);
      if (user.sub === active.user.sub) {
        this.setState(
          this._accounts().map((account) => (account.user.sub === user.sub ? { ...account, user } : account)),
          this.activeSub(),
        );
      }
    } catch {
      // Les informations déjà enregistrées restent affichées.
    }
  }

  private setState(accounts: readonly Account[], active: string | null): void {
    this._accounts.set(accounts);
    this.activeSub.set(active);
    writeStorage(ACCOUNTS_KEY, { active, accounts } satisfies StoredAuth);
  }

  private scheduleRenewal(): void {
    clearTimeout(this.renewTimer);
    const session = this.activeAccount()?.session;
    if (!session) {
      return;
    }
    const delay = Math.max(
      session.expiresAt - Date.now() - this.config.renewBeforeExpirySeconds * 1000,
      0,
    );
    this.renewTimer = setTimeout(async () => {
      if (!(await this.renew())) {
        void this.login(this.router.url);
      }
    }, delay);
  }

  private clear(): void {
    clearTimeout(this.renewTimer);
    sessionStorage.removeItem(PKCE_KEY);
    this.setState([], null);
  }
}
