import { Routes } from '@angular/router';

export default [
  { path: '', loadComponent: () => import('./pages/mail-page/mail-page').then((m) => m.MailPage) },
] satisfies Routes;
