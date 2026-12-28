import type { CartLine } from './cart';
import { loadObject } from './storage';

// Sample delivery charges; the API will send the real ones.
// Charges come from Settings → Delivery (after a reload).
const charges = loadObject('tse-settings-delivery', { dhaka: '70', suburbs: '100', outside: '130' });
export const zones = [
  { id: 'dhaka', label: 'Inside Dhaka', charge: Number(charges.dhaka) || 0, days: '1–2' },
  { id: 'suburbs', label: 'Dhaka suburbs', charge: Number(charges.suburbs) || 0, days: '2–3' },
  { id: 'outside', label: 'Outside Dhaka', charge: Number(charges.outside) || 0, days: '2–4' },
];

export type Order = {
  number: string;
  name: string;
  phone: string;
  address: string;
  zone: (typeof zones)[number];
  lines: CartLine[];
  subtotal: number;
  placedAt: string;
  discount?: number;
  payment?: 'cod' | 'online';
  paid?: boolean;
  note?: string;
};

export const payable = (o: Order) => o.subtotal + o.zone.charge - (o.discount ?? 0);

export function markPaid(number: string) {
  try {
    localStorage.setItem(KEY, JSON.stringify(savedOrders().map((o) => (o.number === number ? { ...o, paid: true } : o))));
  } catch {
    /* storage blocked */
  }
}

// Until the API exists, orders are remembered only in this browser (the newest 10).
const KEY = 'tse-orders';

export function savedOrders(): Order[] {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

export function saveOrder(order: Order) {
  try {
    localStorage.setItem(KEY, JSON.stringify([order, ...savedOrders()].slice(0, 10)));
  } catch {
    /* storage blocked */
  }
}

// Returns the 11-digit Bangladeshi mobile number, or '' when it is not one.
export function normalizePhone(value: string) {
  let d = value.replace(/[০-৯]/g, (c) => String('০১২৩৪৫৬৭৮৯'.indexOf(c))).replace(/\D/g, '');
  if (d.startsWith('880')) d = d.slice(2);
  else if (d.length === 10 && d.startsWith('1')) d = `0${d}`;
  return /^01[3-9]\d{8}$/.test(d) ? d : '';
}
