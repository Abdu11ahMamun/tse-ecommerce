import type { CartLine } from './cart';

// Sample delivery charges; the API will send the real ones.
export const zones = [
  { id: 'dhaka', label: 'Inside Dhaka', charge: 70, days: '1–2' },
  { id: 'suburbs', label: 'Dhaka suburbs', charge: 100, days: '2–3' },
  { id: 'outside', label: 'Outside Dhaka', charge: 130, days: '2–4' },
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
};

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
