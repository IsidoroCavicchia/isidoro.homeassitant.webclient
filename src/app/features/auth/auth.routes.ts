import { Routes } from '@angular/router';

export default [
  { path: '', loadComponent: () => import('./callback-page').then((m) => m.CallbackPage) },
] satisfies Routes;
