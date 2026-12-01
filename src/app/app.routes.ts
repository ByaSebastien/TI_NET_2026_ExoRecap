import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/product',
    pathMatch: 'full',
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./pages/register.page/register.page').then((m) => m.RegisterPage),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login.page/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'product',
    loadComponent: () =>
      import('./pages/product-index.page/product-index.page').then(
        (m) => m.ProductIndexPage,
      ),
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
  {
    path: 'contact',
    loadComponent: () =>
      import('./pages/contact.page/contact.page').then((m) => m.ContactPage),
  },
];
