import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';
import { ThemeService } from '../../../core/services/theme.service';
import { IconName } from '../../models/icon.model';
import { Icon } from '../icon/icon';
import { ProfileSwitcher } from '../profile-switcher/profile-switcher';

interface NavItem {
  readonly path: string;
  readonly label: string;
  readonly icon: IconName;
  readonly exact: boolean;
}

@Component({
  selector: 'app-sidebar',
  imports: [Icon, ProfileSwitcher, RouterLink, RouterLinkActive],
  templateUrl: './app-sidebar.html',
  styleUrl: './app-sidebar.scss',
})
export class AppSidebar {
  protected readonly theme = inject(ThemeService);
  protected readonly auth = inject(AuthService);

  protected readonly items: readonly NavItem[] = [
    { path: '/', label: 'Accueil', icon: 'grid', exact: true },
    { path: '/calendar', label: 'Calendrier', icon: 'calendar', exact: false },
    { path: '/notes', label: 'Notes', icon: 'note', exact: false },
    { path: '/home', label: 'Maison', icon: 'home', exact: false },
    { path: '/settings', label: 'Paramètres', icon: 'settings', exact: false },
  ];
}
