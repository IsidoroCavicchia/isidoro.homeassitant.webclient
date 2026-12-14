import { HttpClient, HttpParams } from '@angular/common/http';
import { computed, DOCUMENT, inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { AUTH_CONFIG } from './auth.config';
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
  readonly email?: string;
}

export interface AuthCallbackMessage {
  readonly type: 'isidoro-auth-callback';
  readonly code: string | null;
  readonly state: string | null;
  readonly error: string | null;
}

const SESSION_KEY = 'auth.session';
const PKCE_KEY = 'auth.pkce';
const RETURN_URL_KEY = 'auth.returnUrl';
const SILENT_TIMEOUT_MS = 10_000;

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly config = inject(AUTH_CONFIG);
  private readonly document = inject(DOCUMENT);

  private readonly session = signal<Session | null>(this.restoreSession());
  private renewTimer: ReturnType<typeof setTimeout> | undefined;

  readonly user = signal<UserProfile | null>(null);
  readonly isAuthenticated = computed(() => {
    const session = this.session();
    return session !== null && session.expiresAt > Date.now();
  });
  readonly accessToken = computed(() =>
    this.isAuthenticated() ? this.session()!.accessToken : null,
  );

  constructor() {
    if (this.isAuthenticated()) {
      this.scheduleRenewal();
      void this.loadUserInfo();
    }
  }

  login(returnUrl = '/'): Promise<void> {
    sessionStorage.setItem(RETURN_URL_KEY, returnUrl);
    return this.redirectToAuthorize(false);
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

  logout(): void {
    const idToken = this.session()?.idToken;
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
  async renew(): Promise<boolean> {
    const view = this.document.defaultView;
    if (!view) {
      return false;
    }
    const url = await this.prepareAuthorizeUrl(true);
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
      await this.exchangeCode(message.code, message.state);
      return true;
    } catch {
      this.clear();
      return false;
    } finally {
      iframe.remove();
    }
  }

  private async redirectToAuthorize(silent: boolean): Promise<void> {
    this.document.defaultView!.location.assign(await this.prepareAuthorizeUrl(silent));
  }

  private async prepareAuthorizeUrl(silent: boolean): Promise<string> {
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
    if (silent) {
      params.set('prompt', 'none');
    }
    return `${this.config.authority}/connect/authorize?${params}`;
  }

  private async exchangeCode(code: string | null, state: string | null): Promise<void> {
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
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    this.session.set(session);
    this.scheduleRenewal();
    await this.loadUserInfo();
  }

  private async loadUserInfo(): Promise<void> {
    try {
      this.user.set(
        await firstValueFrom(
          this.http.get<UserProfile>(`${this.config.authority}/connect/userinfo`),
        ),
      );
    } catch {
      this.user.set(null);
    }
  }

  private scheduleRenewal(): void {
    clearTimeout(this.renewTimer);
    const session = this.session();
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
    sessionStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(PKCE_KEY);
    this.session.set(null);
    this.user.set(null);
  }

  private restoreSession(): Session | null {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      return raw ? (JSON.parse(raw) as Session) : null;
    } catch {
      return null;
    }
  }
}
