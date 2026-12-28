// Demo sign-in only: nothing is checked against a server and no password is ever stored.
import { loadObject, saveObject } from './storage';

export type Admin = { name: string; email: string };
export type Customer = { name: string; phone: string; email: string };

const ADMIN = 'tse-admin-session';
const CUSTOMER = 'tse-customer';

export const getAdmin = (): Admin | null => {
  const a = loadObject(ADMIN, { name: '', email: '' });
  return a.email ? a : null;
};
export const setAdmin = (admin: Admin | null) => saveObject(ADMIN, admin);

export const getCustomer = (): Customer | null => {
  const c = loadObject(CUSTOMER, { name: '', phone: '', email: '' });
  return c.phone ? c : null;
};
export const setCustomer = (customer: Customer | null) => saveObject(CUSTOMER, customer);
