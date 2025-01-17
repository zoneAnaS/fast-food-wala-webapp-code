import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadChildren: () =>
      import('./modules/home/home.module').then((m) => m.HomeModule), // Lazy load the Home module
  },
  {
    path: 'menu',
    loadChildren: () =>
      import('./modules/menu/menu.module').then((m) => m.MenuModule), // Lazy load the Menu module
  },
  {
    path: '', // This will reroute to 'home' if no route is matched
    redirectTo: '/home',
    pathMatch: 'full',
  },
  {
    path: '**', // Wildcard route for redirecting any non-matching paths to home
    redirectTo: '/home',
    pathMatch: 'full',
  },
];
