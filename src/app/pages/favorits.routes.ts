import { Routes } from '@angular/router';

export const FAVORITS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./favorits-page.component')
        .then((m) => m.FavoritsPageComponent)
  }
];