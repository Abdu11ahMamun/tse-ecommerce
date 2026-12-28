import { useState, type FormEvent } from 'react';
import { shop } from '../../lib/mock';
import { orderTotal, useOrders } from '../../lib/adminData';
import { normalizePhone } from '../../lib/order';
import { money } from '../../lib/products';

const steps = ['Order placed', 'Confirmed', 'Shipped', 'Delivered'];
const input = 'h-12 w-full rounded-md border border-stone-300 px-3.5 focus:border-accent focus:outline-none';
const box = 'rounded-2xl border border-stone-200 p-4 sm:p-6';

export default function TrackOrder() {
  const { orders } = useOrders();
  const [number, setNumber] = useState('');
  const order = orders.find((o) => o.number === number);
  const done = order ? steps.indexOf(order.status === 'Pending' ? 'Order placed' : order.status) : 0;
  const [message, setMessage] = useState('');

  function find(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const wanted = String(data.get('order')).trim().toUpperCase();
    const phone = normalizePhone(String(data.get('phone')));
    const found = orders.find((o) => o.number === wanted && o.phone === phone);
    setNumber(found?.number ?? '');
    setMessage(found ? '' : 'No order found with this order number and mobile number.');
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-bold">Track order</h1>
      <p className="mt-2 text-stone-600">Enter your order number and the mobile number you ordered with.</p>
      <form onSubmit={find} className={`${box} mt-5 grid gap-4 sm:grid-cols-2`}>
        <label className="text-sm font-medium">Order number<input name="order" required placeholder="TSE-000000" className={`${input} mt-1 uppercase`} /></label>
        <label className="text-sm font-medium">Mobile number<input name="phone" type="tel" required placeholder="01XXXXXXXXX" className={`${input} mt-1`} /></label>
        <button type="submit" className="h-12 rounded-md bg-accent px-6 font-semibold text-white sm:col-span-2 sm:w-fit">Track order</button>
      </form>
      {message && <p role="alert" className="mt-4 text-red-600">{message}</p>}
      {order && (
        <div className="mt-6 space-y-5">
          <div className={box}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-mono text-lg font-bold">{order.number}</p>
              <p className="text-sm text-stone-500">Placed {new Date(order.placedAt).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })}</p>
            </div>
            {order.status === 'Cancelled' && <p className="mt-3 font-semibold text-red-600">This order was cancelled.</p>}
            <ol aria-label="Order progress" className="mt-5 grid grid-cols-4 gap-1 text-center text-xs sm:text-sm">
              {steps.map((s, i) => (
                <li key={s} aria-current={i === done ? 'step' : undefined} className="flex flex-col items-center gap-1.5">
                  <span className={`grid size-8 place-items-center rounded-full font-bold ${i <= done ? 'bg-accent text-white' : 'bg-stone-100 text-stone-400'}`}>{i + 1}</span>
                  <span className={i <= done ? 'font-medium' : 'text-stone-400'}>{s}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className={`${box} text-sm`}>
            <h2 className="text-base font-semibold">Items</h2>
            <ul className="mt-3 divide-y divide-stone-100">
              {order.lines.map((l) => (
                <li key={`${l.name}-${l.option}`} className="flex justify-between gap-3 py-2">
                  <span>{l.quantity} × {l.name}{l.option && ` (${l.option})`}</span><span className="font-medium">{money(l.price * l.quantity)}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-3 space-y-1 border-t border-stone-100 pt-3">
              <div className="flex justify-between"><dt>Delivery charge</dt><dd>{money(order.delivery)}</dd></div>
              <div className="flex justify-between font-semibold"><dt>To pay on delivery</dt><dd>{money(orderTotal(order))}</dd></div>
            </dl>
          </div>
          <a href={`tel:${shop.phone}`} className="inline-block rounded-md border border-stone-300 px-5 py-2.5 font-semibold">Call us</a>
        </div>
      )}
    </div>
  );
}
