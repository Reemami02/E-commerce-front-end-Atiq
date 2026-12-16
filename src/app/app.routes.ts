import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Home } from './layout/pages/home/home';
import { Dashboard } from './dashboard/dashboard';
import { Notfound } from './shared/notfound/notfound';
import { Login } from './shared/login/login';
import { SignUp } from './shared/sign-up/sign-up';
import { canDeactivateGuard } from './core/guards/can-deactivate-guard';
import { adminGuard } from './core/guards/admin-guard';
import { matchGuard } from './core/guards/match-guard';

export const routes: Routes = [
  { path: 'login', component: Login },

  {
    path: '',
    component: Layout,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: Home },
      {
        path: 'products-list',
        loadComponent: () => import('./layout/pages/product/product').then((c) => c.Product),
      },
      {
        path: 'product/:slug',
        loadComponent: () =>
          import('./layout/pages/product-details/product-details').then((c) => c.ProductDetails),
      },
      {
        path: 'about',
        loadComponent: () => import('./layout/pages/about/about').then((c) => c.About),
      },
      {
        path: 'faq',
        loadComponent: () => import('./layout/pages/faq/faq').then((c) => c.Faq),
      },
      {
        path: 'page/:pageName',
        loadComponent: () =>
          import('./layout/pages/content-page/content-page').then((c) => c.ContentPage),
      },
      {
        path: 'contactUs',
        loadComponent: () =>
          import('./layout/pages/contact-us/contact-us').then((c) => c.ContactUs),
      },
      {
        path: 'cart',
        loadComponent: () => import('./layout/pages/cart/cart').then((c) => c.Cart),
      },
      {
        path: 'checkout',
        loadComponent: () => import('./layout/pages/checkout/checkout').then((c) => c.Checkout),
        canMatch: [matchGuard],
      },
      {
        path: 'my-profile',
        loadComponent: () =>
          import('./layout/pages/my-profile/my-profile').then((c) => c.MyProfile),
        canMatch: [matchGuard],
      },
      {
        path: 'my-orders',
        loadComponent: () => import('./layout/pages/my-orders/my-orders').then((c) => c.MyOrders),
        canMatch: [matchGuard],
      },
      { path: 'signup', component: SignUp, canDeactivate: [canDeactivateGuard] },
    ],
  },

  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [adminGuard],
    children: [
      { path: '', redirectTo: 'overview', pathMatch: 'full' },
      {
        path: 'overview',
        loadComponent: () => import('./dashboard/pages/overview/overview').then((c) => c.Overview),
      },
      {
        path: 'products',
        loadComponent: () => import('./dashboard/pages/products/products').then((c) => c.Products),
      },
      {
        path: 'categories',
        loadComponent: () =>
          import('./dashboard/pages/categories/categories').then((c) => c.Categories),
      },
      {
        path: 'orders',
        loadComponent: () => import('./dashboard/pages/orders/orders').then((c) => c.Orders),
      },
      {
        path: 'users',
        loadComponent: () => import('./dashboard/pages/users/users').then((c) => c.Users),
      },
      {
        path: 'carts',
        loadComponent: () => import('./dashboard/pages/carts/carts').then((c) => c.Carts),
      },
      {
        path: 'messages',
        loadComponent: () => import('./dashboard/pages/messages/messages').then((c) => c.Messages),
      },
      {
        path: 'testimonials',
        loadComponent: () =>
          import('./dashboard/pages/testimonials/testimonials').then((c) => c.Testimonials),
      },
      {
        path: 'faqs',
        loadComponent: () => import('./dashboard/pages/faqs/faqs').then((c) => c.Faqs),
      },
      {
        path: 'site-content',
        loadComponent: () =>
          import('./dashboard/pages/site-content/site-content').then((c) => c.SiteContent),
      },
      {
        path: 'reports',
        loadComponent: () => import('./dashboard/pages/reports/reports').then((c) => c.Reports),
      },
      {
        path: 'backup',
        loadComponent: () => import('./dashboard/pages/backup/backup').then((c) => c.Backup),
      },
    ],
  },

  { path: '**', component: Notfound },
];
