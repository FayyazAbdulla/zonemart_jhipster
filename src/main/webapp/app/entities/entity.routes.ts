import { Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'authority',
    data: { pageTitle: 'Authorities' },
    loadChildren: () => import('./admin/authority/authority.routes'),
  },
  {
    path: 'app-user',
    data: { pageTitle: 'AppUsers' },
    loadChildren: () => import('./app-user/app-user.routes'),
  },
  {
    path: 'category',
    data: { pageTitle: 'Categories' },
    loadChildren: () => import('./category/category.routes'),
  },
  {
    path: 'product',
    data: { pageTitle: 'Products' },
    loadChildren: () => import('./product/product.routes'),
  },
  {
    path: 'cart',
    data: { pageTitle: 'Carts' },
    loadChildren: () => import('./cart/cart.routes'),
  },
  {
    path: 'cart-item',
    data: { pageTitle: 'CartItems' },
    loadChildren: () => import('./cart-item/cart-item.routes'),
  },
  {
    path: 'order',
    data: { pageTitle: 'Orders' },
    loadChildren: () => import('./order/order.routes'),
  },
  {
    path: 'payment',
    data: { pageTitle: 'Payments' },
    loadChildren: () => import('./payment/payment.routes'),
  },
  {
    path: 'shipment',
    data: { pageTitle: 'Shipments' },
    loadChildren: () => import('./shipment/shipment.routes'),
  },
  /* jhipster-needle-add-entity-route - JHipster will add entity modules routes here */
];

export default routes;
