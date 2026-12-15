import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PopoverModule } from 'primeng/popover';
import { AuthService } from '../../../core/auth/auth.service';
import { ProfileService } from '../../../core/services/profile.service';
import { ToastService } from '../../../core/services/toast.service';
import { Profile } from '../../models/profile.model';
import { Avatar } from '../avatar/avatar';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-profile-switcher',
  imports: [Avatar, Icon, PopoverModule, RouterLink],
  template: `
    <button
      type="button"
      class="trigger"
      aria-haspopup="dialog"
      [class.trigger--pill]="variant() === 'pill'"
      [attr.aria-label]="'Compte actif : ' + profiles.current().name + '. Changer de compte'"
      (click)="menu.toggle($event)"
    >
      <app-avatar [profile]="profiles.current()" style="--avatar-size: 3rem" />
      @if (variant() === 'pill') {
        <span class="trigger__name">{{ profiles.current().name }}</span>
        <app-icon name="chevron-down" style="--icon-size: 1.1rem" />
      }
    </button>

    <p-popover #menu ariaLabel="Choisir un compte">
      <div class="hv-menu">
        <div role="radiogroup" aria-label="Compte" class="hv-menu">
          @for (profile of profiles.profiles(); track profile.id) {
            <button
              type="button"
              class="hv-menu__item"
              role="radio"
              [attr.aria-checked]="profile.id === profiles.currentId()"
              (click)="select(profile); menu.hide()"
            >
              <app-avatar [profile]="profile" style="--avatar-size: 3rem" />
              <span class="hv-menu__label">{{ profile.name }}</span>
              @if (profile.id === profiles.currentId()) {
                <app-icon name="check" style="--icon-size: 1.25rem" />
              }
            </button>
          }
        </div>
        <button type="button" class="hv-menu__item" (click)="profiles.add(); menu.hide()">
          <app-icon name="users" />
          <span class="hv-menu__label">Ajouter un compte</span>
        </button>
        <a class="hv-menu__item" routerLink="/settings" (click)="menu.hide()">
          <app-icon name="users" />
          <span class="hv-menu__label">Gérer les comptes</span>
        </a>
        <button type="button" class="hv-menu__item" (click)="auth.logout(); menu.hide()">
          <app-icon name="logout" />
          <span class="hv-menu__label">Se déconnecter</span>
        </button>
      </div>
    </p-popover>
  `,
  styles: `
    :host {
      display: inline-flex;
    }
    .trigger {
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      min-width: var(--hv-touch);
      min-height: var(--hv-touch);
      padding: 0;
      border: 0;
      border-radius: var(--hv-radius-pill);
      background: transparent;
      transition: background-color var(--hv-duration) var(--hv-ease);
    }
    .trigger:hover {
      background: var(--hv-surface-raised);
    }
    .trigger--pill {
      padding: 0.25rem 0.9rem 0.25rem 0.3rem;
      border: 1px solid var(--hv-border);
      background: var(--hv-surface);
      color: var(--hv-text);
      backdrop-filter: blur(16px);
    }
    .trigger__name {
      font-weight: 600;
    }
  `,
})
export class ProfileSwitcher {
  protected readonly profiles = inject(ProfileService);
  protected readonly auth = inject(AuthService);
  private readonly toast = inject(ToastService);

  readonly variant = input<'pill' | 'avatar'>('pill');

  protected select(profile: Profile): void {
    if (profile.id !== this.profiles.currentId()) {
      void this.profiles.select(profile.id);
      this.toast.show(`Compte actif : ${profile.name}`);
    }
  }
}
