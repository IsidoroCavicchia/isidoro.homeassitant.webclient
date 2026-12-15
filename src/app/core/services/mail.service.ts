import { computed, inject, Service, signal } from '@angular/core';
import { MAIL_MOCK } from '../../mock-data/mail.mock';
import { Mail } from '../../shared/models/mail.model';
import { ProfileId } from '../../shared/models/profile.model';
import { ProfileService } from './profile.service';

@Service()
export class MailService {
  private readonly profile = inject(ProfileService);
  private readonly store = signal<Record<ProfileId, readonly Mail[]>>({});

  readonly mails = computed(() => this.store()[this.profile.currentId()] ?? MAIL_MOCK);
  readonly unreadCount = computed(() => this.mails().filter((mail) => mail.unread).length);

  markRead(id: string): void {
    const profileId = this.profile.currentId();
    this.store.update((store) => ({
      ...store,
      [profileId]: (store[profileId] ?? MAIL_MOCK).map((mail) =>
        mail.id === id ? { ...mail, unread: false } : mail,
      ),
    }));
  }
}
