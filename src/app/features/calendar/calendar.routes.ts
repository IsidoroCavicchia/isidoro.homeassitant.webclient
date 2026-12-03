import { Routes } from '@angular/router';

export default [
  { path: '', loadComponent: () => import('./pages/calendar-page/calendar-page').then((m) => m.CalendarPage) },
] satisfies Routes;
