import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/product/1',
    pathMatch: 'full',
  },
  {
    path: 'product/create',
    loadComponent: () =>
      import('./pages/product-create.page/product-create.page').then(
        (m) => m.ProductCreatePage,
      ),
  },
  {
    path: 'product/:id',
    loadComponent: () =>
      import('./pages/product-details.page/product-details.page').then(
        (m) => m.ProductDetailsPage,
      ),
  },
];
