import { Routes } from '@angular/router';
import { MenuComponent } from './features/guest/menu/menu.component';
import { HomeComponent } from './features/guest/home/home.component';
import { firstVisitGuard } from './core/guards/first-visit.guard';
import { accessGuard } from './core/guards/access.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    canActivate: [accessGuard, firstVisitGuard],
    component: HomeComponent,
  },
  {
    path: 'menu',
    canActivate: [accessGuard],
    component: MenuComponent,
  },
  {
    path: 'welcome',
    canActivate: [accessGuard],
    loadComponent: () =>
      import('./features/guest/welcome-screen/welcome-screen.component').then(
        (resp) => resp.WelcomeScreenComponent
      ),
  },
  {
    path: 'access',
    loadComponent: () =>
      import('./features/guest/access/access.component').then(
        (resp) => resp.AccessComponent
      ),
  },
  {
    path: 'admin',
    loadComponent: () =>
      import('@features/admin/admin.component').then(
        (resp) => resp.AdminComponent
      ),

    children: [
      {
        path: 'user/:id/edit',
        loadComponent: () =>
          import('@features/admin/user/edit-user/edit-user.component').then(
            (resp) => resp.EditUserComponent
          ),
      },
      {
        path: 'user/add',
        loadComponent: () =>
          import('@features/admin/user/add-user/add-user.component').then(
            (resp) => resp.AddUserComponent
          ),
      },
      {
        path: 'user/my-account/:id',
        loadComponent: () =>
          import('@features/admin/user/my-account/my-account.component').then(
            (resp) => resp.MyAccountComponent
          ),
      },
      {
        path: 'order_history',
        loadComponent: () =>
          import('@features/admin/order-history/order-history.component').then(
            (resp) => resp.OrderHistoryComponent
          ),
      },
      {
        path: 'product/edit/:id',
        loadComponent: () =>
          import(
            '@features/admin/product/edit-product/edit-product.component'
          ).then((resp) => resp.EditProductComponent),
      },
      {
        path: 'product/add',
        loadComponent: () =>
          import(
            '@features/admin/product/add-product/add-product.component'
          ).then((resp) => resp.AddProductComponent),
      },
    ],
  },
  {
    path: 'waiter',
    loadComponent: () =>
      import('@features/waiter/waiter.component').then(
        (resp) => resp.WaiterComponent
      ),
    children: [
      {
        path: 'order_panel',
        loadComponent: () =>
          import(
            '@features/waiter/waiter-order-panel/waiter-order-panel.component'
          ).then((resp) => resp.WaiterOrderPanelComponent),
      },
    ],
  },
  {
    path: 'chef',
    loadComponent: () =>
      import('@features/chef/chef.component').then(
        (resp) => resp.ChefComponent
      ),
    children: [
      {
        path: 'order_panel',
        loadComponent: () =>
          import(
            '@features/chef/chef-order-panel/chef-order-panel.component'
          ).then((resp) => resp.ChefOrderPanelComponent),
      },
    ],
  },
];
