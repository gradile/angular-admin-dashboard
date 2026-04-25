import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./auth/login/login').then(m => m.Login) },
];
