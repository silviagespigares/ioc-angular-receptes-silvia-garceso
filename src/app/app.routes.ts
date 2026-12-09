
import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'receptes'
  },
  {
    path: 'receptes',
    loadComponent: () =>
      import('./pages/receptes/receptes-page.component')
        .then((m) => m.ReceptesPageComponent)
  },
  {
    path: 'receptes/:id',
    loadComponent: () =>
      import('./pages/receptes/detall-recepta-page.component')
        .then((m) => m.DetallReceptaPageComponent)
  },
  {
    path: 'favorits',
    loadComponent: () =>
      import('./pages/favorits-page.component')
        .then((m) => m.FavoritsPageComponent)
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login-page.component')
        .then((m) => m.LoginPageComponent)
  },
  {
    path: 'privat',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/privat-page.component')
        .then((m) => m.PrivatPageComponent)
  },
  {
    path: '**',
    redirectTo: 'receptes'
  }
];
