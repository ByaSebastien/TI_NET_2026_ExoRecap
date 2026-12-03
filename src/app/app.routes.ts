import { Routes } from '@angular/router';
import { isAuthenticatedGuard } from './guards/is-authenticated-guard';
import { areYouSureGuard } from './guards/are-you-sure-guard';
import { isNotAuthenticatedGuard } from './guards/is-not-authenticated-guard';
import { productIndexResolver } from './resolvers/product-index-resolver';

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
    canActivate: [isNotAuthenticatedGuard],
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login.page/login.page').then((m) => m.LoginPage),
    canActivate: [isNotAuthenticatedGuard],
  },
  {
    path: 'product',
    loadComponent: () =>
      import('./pages/product-index.page/product-index.page').then(
        (m) => m.ProductIndexPage,
      ),
    resolve: {
      'products': productIndexResolver,
    },
  },
  {
    path: 'product/create',
    loadComponent: () =>
      import('./pages/product-create.page/product-create.page').then(
        (m) => m.ProductCreatePage,
      ),
    canActivate: [isAuthenticatedGuard],
    canDeactivate: [areYouSureGuard],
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
