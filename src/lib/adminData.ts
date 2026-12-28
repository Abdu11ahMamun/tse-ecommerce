import { useState } from 'react';
import { savedOrders, zones } from './order';
import { products, seedProducts } from './products';
import { loadList, logAction, saveList } from './storage';

// Sample data until the Spring Boot API exists.
export const statuses = ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'] as const;
export type Status = (typeof statuses)[number];
export const chip: Record<Status, string> = { Pending: 'c-pending', Confirmed: 'c-confirmed', Shipped: 'c-shipped', Delivered: 'c-delivered', Cancelled: 'c-cancelled' };

export type AdminOrder = {
  number: string;
  name: string;
  phone: string;
  address: string;
  placedAt: string;
  delivery: number;
  lines: { name: string; option?: string; price: number; quantity: number }[];
  status: Status;
  discount?: number;
  payment?: 'cod' | 'online';
  paid?: boolean;
  note?: string;
};

// Orders added or edited in the admin, keyed by order number.
const EDITS = 'tse-admin-orders';
export function saveAdminOrder(order: AdminOrder) {
  saveList(EDITS, [order, ...loadList<AdminOrder>(EDITS, () => []).filter((o) => o.number !== order.number)]);
  logAction(`Saved order ${order.number}`);
}

export const stockOf = (id: number) => {
  const p = products.find((x) => x.id === id)!;
  if (p.stock !== undefined) return p.stock;
  return !p.inStock ? 0 : (p.stockLeft ?? 12 + ((id * 17) % 60));
};
export const LOW_STOCK = 5;

const daysAgo = (days: number, hour: number) => {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(hour, 15, 0, 0);
  // Today's sample orders must not be in the future.
  return new Date(Math.min(d.getTime(), Date.now())).toISOString();
};

// [days ago, hour, name, zone index, status, [product id, quantity][]]
const seed: [number, number, string, number, Status, [number, number][]][] = [
  [0, 10, 'Rahim Uddin', 0, 'Pending', [[1, 2], [6, 1]]],
  [0, 9, 'Nusrat Jahan', 2, 'Pending', [[11, 1]]],
  [1, 18, 'Tanvir Ahmed', 0, 'Confirmed', [[7, 1], [13, 2]]],
  [1, 11, 'Sadia Islam', 1, 'Pending', [[2, 1]]],
  [2, 14, 'Karim Hossain', 0, 'Shipped', [[12, 2]]],
  [3, 16, 'Mitu Akter', 2, 'Delivered', [[6, 2], [8, 1]]],
  [3, 10, 'Fahim Reza', 0, 'Cancelled', [[10, 1]]],
  [4, 13, 'Sumaiya Khan', 1, 'Delivered', [[1, 1], [15, 3]]],
  [5, 17, 'Arif Chowdhury', 0, 'Delivered', [[11, 1], [3, 1]]],
  [6, 12, 'Jannat Ferdous', 2, 'Delivered', [[9, 2], [14, 1]]],
];

const samples: AdminOrder[] = seed.map(([days, hour, name, zone, status, items], i) => ({
  number: `TSE-${100210 - i}`,
  name,
  phone: `0170000000${i}`,
  address: `House ${i + 3}, Road ${i + 1}, sample address`,
  placedAt: daysAgo(days, hour),
  delivery: zones[zone].charge,
  status,
  lines: items.map(([id, quantity]) => {
    const p = seedProducts.find((x) => x.id === id)!;
    return { name: p.name, price: p.price, quantity };
  }),
}));

const KEY = 'tse-admin-status';
function readStatuses(): Record<string, Status> {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}') ?? {};
  } catch {
    return {};
  }
}

export const orderTotal = (o: AdminOrder) => o.lines.reduce((n, l) => n + l.price * l.quantity, o.delivery) - (o.discount ?? 0);

// Sample orders plus the ones placed from the shop in this browser.
export function useOrders() {
  const [changed, setChanged] = useState(readStatuses);
  const placed: AdminOrder[] = savedOrders().map((o) => ({ ...o, delivery: o.zone.charge, status: 'Pending' }));
  const edits = loadList<AdminOrder>(EDITS, () => []);
  const base = [...placed, ...samples];
  const added = edits.filter((e) => !base.some((o) => o.number === e.number));
  const orders = [...added, ...base.map((o) => edits.find((e) => e.number === o.number) ?? o)]
    .map((o) => ({ ...o, status: changed[o.number] ?? o.status }))
    .sort((a, b) => b.placedAt.localeCompare(a.placedAt));
  const setStatus = (number: string, status: Status) => {
    const next = { ...changed, [number]: status };
    setChanged(next);
    logAction(`Order ${number} marked ${status}`);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };
  return { orders, setStatus };
}

export const when = (iso: string) => new Date(iso).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

// Customers are worked out from their orders, one per mobile number.
export function customersFrom(orders: AdminOrder[]) {
  const byPhone = new Map<string, AdminOrder[]>();
  orders.forEach((o) => byPhone.set(o.phone, [...(byPhone.get(o.phone) ?? []), o]));
  return [...byPhone].map(([phone, list]) => ({
    phone,
    name: list[0].name,
    address: list[0].address,
    orders: list,
    spent: list.filter((o) => o.status !== 'Cancelled').reduce((n, o) => n + orderTotal(o), 0),
    last: list[0].placedAt,
  }));
}
