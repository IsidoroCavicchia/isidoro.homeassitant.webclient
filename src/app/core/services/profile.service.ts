import { computed, inject, Service } from '@angular/core';
import { Profile, ProfileId } from '../../shared/models/profile.model';
import { Account, AuthService } from '../auth/auth.service';

const FALLBACK: Profile = { id: '', name: 'Utilisateur', initials: 'U', tone: 'cyan' };
const IMAGE_PATTERN = /^data:image\/[a-z0-9.+-]+;base64,/i;

function toProfile({ user }: Account): Profile {
  const name = user.name ?? user.preferred_username ?? user.username ?? user.email ?? FALLBACK.name;
  const image = user.image ?? user.picture;
  let hash = 0;
  for (const char of user.sub) {
    hash = (hash * 31 + char.charCodeAt(0)) | 0;
  }
  return {
    id: user.sub,
    name,
    initials: name.trim().charAt(0).toUpperCase() || FALLBACK.initials,
    tone: hash % 2 === 0 ? 'cyan' : 'rose',
    image: image && IMAGE_PATTERN.test(image) ? image : undefined,
  };
}

/** Comptes connectés sur ce navigateur ; le compte actif détermine la session utilisée. */
@Service()
export class ProfileService {
  private readonly auth = inject(AuthService);

  readonly profiles = computed(() => this.auth.accounts().map(toProfile));
  readonly current = computed(() => {
    const account = this.auth.activeAccount();
    return account ? toProfile(account) : FALLBACK;
  });
  readonly currentId = computed<ProfileId>(() => this.current().id);

  select(id: ProfileId): Promise<void> {
    return this.auth.switchAccount(id);
  }

  add(): Promise<void> {
    return this.auth.addAccount();
  }

  remove(id: ProfileId): void {
    this.auth.removeAccount(id);
  }
}
