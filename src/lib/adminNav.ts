import type { LucideName } from '../components/LucideIcon';

type NavGroup = { label?: string; items: { label: string; icon: LucideName; to: string }[] };

export const navGroups: NavGroup[] = [
  { items: [
    { label: 'Dashboard', icon: 'dashboard', to: '/admin' },
    { label: 'Orders', icon: 'cart', to: '/admin/orders' },
    { label: 'Invoices & labels', icon: 'file', to: '/admin/orders/invoices' },
    { label: 'Incomplete checkouts', icon: 'bag', to: '/admin/incomplete-checkouts' },
    { label: 'Calls', icon: 'user', to: '/admin/calls' },
    { label: 'Fraud check', icon: 'shield-check', to: '/admin/customers/courier-check' },
    { label: 'Products', icon: 'package', to: '/admin/products' },
    { label: 'Categories', icon: 'folder', to: '/admin/categories' },
  ] },
  { label: 'Customers', items: [
    { label: 'Customers', icon: 'users', to: '/admin/customers' },
    { label: 'Carts & wishlists', icon: 'heart', to: '/admin/customers/carts-wishlists' },
    { label: 'Reviews', icon: 'star', to: '/admin/reviews' },
    { label: 'Product questions', icon: 'question', to: '/admin/questions' },
  ] },
  { label: 'Marketing', items: [
    { label: 'Landing pages', icon: 'file', to: '/admin/landing-pages' },
    { label: 'Bundle offers', icon: 'bag', to: '/admin/offers' },
    { label: 'Coupons', icon: 'tag', to: '/admin/coupons' },
    { label: 'Banners', icon: 'megaphone', to: '/admin/content/banners' },
    { label: 'Pages', icon: 'file', to: '/admin/content/pages' },
  ] },
  { label: 'Team', items: [
    { label: 'Employees', icon: 'user', to: '/admin/employees' },
    { label: 'Roles & permissions', icon: 'shield', to: '/admin/roles' },
    { label: 'Audit log', icon: 'archive', to: '/admin/audit-log' },
  ] },
];

export const settingsLinks = [
  { label: 'Business', to: '/admin/settings/business' },
  { label: 'Website & domain', to: '/admin/settings/website' },
  { label: 'Storefront', to: '/admin/settings/storefront' },
  { label: 'Delivery & checkout', to: '/admin/settings/delivery' },
  { label: 'Printing', to: '/admin/settings/printing' },
  { label: 'Order management', to: '/admin/settings/order-management' },
  { label: 'Payments', to: '/admin/settings/payments' },
  { label: 'Couriers', to: '/admin/settings/couriers' },
  { label: 'Courier records', to: '/admin/settings/courier-records' },
  { label: 'Fraud rules', to: '/admin/settings/fraud' },
  { label: 'SMS', to: '/admin/settings/sms' },
  { label: 'Email', to: '/admin/settings/email' },
  { label: 'Telegram', to: '/admin/settings/telegram' },
  { label: 'Customer sign-in', to: '/admin/settings/customer-sign-in' },
  { label: 'AI assistant', to: '/admin/settings/ai' },
  { label: 'Tracking & pixels', to: '/admin/settings/tracking' },
  { label: 'Office phone', to: '/admin/settings/phone' },
  { label: 'Resource usage', to: '/admin/resources' },
  { label: 'Updates', to: '/admin/updates' },
];
