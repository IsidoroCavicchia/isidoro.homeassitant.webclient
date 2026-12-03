import { Routes } from '@angular/router';

export default [
  { path: '', loadComponent: () => import('./pages/notes-page/notes-page').then((m) => m.NotesPage) },
] satisfies Routes;
