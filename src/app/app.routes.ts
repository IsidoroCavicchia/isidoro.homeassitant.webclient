import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth.guard';

export const routes: Routes = [
  {
    path: 'callback',
    title: 'Connexion',
    loadChildren: () => import('./features/auth/auth.routes'),
  },
  {
    path: '',
    canActivateChild: [authGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Accueil',
        loadChildren: () => import('./features/dashboard/dashboard.routes'),
      },
      {
        path: 'calendar',
        title: 'Calendrier',
        loadChildren: () => import('./features/calendar/calendar.routes'),
      },
      {
        path: 'notes',
        title: 'Notes',
        loadChildren: () => import('./features/notes/notes.routes'),
      },
      { path: 'home', title: 'Maison', loadChildren: () => import('./features/home/home.routes') },
      { path: 'mail', title: 'Mails', loadChildren: () => import('./features/mail/mail.routes') },
      {
        path: 'settings',
        title: 'Paramètres',
        loadChildren: () => import('./features/settings/settings.routes'),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
