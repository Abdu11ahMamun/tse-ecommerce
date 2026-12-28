import { Link, useLocation, useParams } from 'react-router';
import Icon from '../../components/Icon';
import { payable, savedOrders, type Order } from '../../lib/order';
import { money } from '../../lib/products';

export default function OrderThanks() {
  const { orderId } = useParams();
  const state = useLocation().state as Order | null;
  const order = savedOrders().find((o) => o.number === orderId) ?? state;
  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:py-14">
      <div className="text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-brand-50 text-brand"><Icon name="check" className="size-8" /></span>
        <h1 className="mt-5 text-2xl font-bold sm:text-3xl">Thank you! Your order has been placed.</h1>
        <p className="mt-2 text-stone-600">We will call you soon to confirm your order.</p>
        {order && <p className="mt-4 inline-block rounded-xl bg-stone-100 px-4 py-2 font-mono text-lg font-bold">{order.number}</p>}
      </div>
      {order && (
        <>
          <div className="mt-8 rounded-2xl border border-stone-200 text-sm">
            <ul className="divide-y divide-stone-100 px-5">
              {order.lines.map((l) => (
                <li key={`${l.id}-${l.option}`} className="flex justify-between gap-4 py-3">
                  <span>{l.name}{l.option && ` (${l.option})`} × {l.quantity}</span>
                  <span className="font-medium">{money(l.price * l.quantity)}</span>
                </li>
              ))}
            </ul>
            <dl className="space-y-2 border-t border-stone-200 bg-stone-50 px-5 py-4">
              <div className="flex justify-between"><dt>Subtotal</dt><dd>{money(order.subtotal)}</dd></div>
              <div className="flex justify-between"><dt>Delivery</dt><dd>{money(order.zone.charge)}</dd></div>
              {!!order.discount && <div className="flex justify-between"><dt>Discount</dt><dd>−{money(order.discount)}</dd></div>}
              <div className="flex justify-between text-base font-bold"><dt>{order.paid ? 'Paid online (demo)' : 'Total to pay on delivery'}</dt><dd>{money(payable(order))}</dd></div>
            </dl>
          </div>
          <div className="mt-6 rounded-2xl border border-stone-200 p-5 text-sm">
            <p className="font-semibold">Delivery to</p>
            <p className="mt-1">{order.name} · {order.phone}</p>
            <p>{order.address}</p>
            <p className="mt-2 text-stone-500">Estimated delivery: {order.zone.days} days</p>
          </div>
        </>
      )}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Link to="/shop" className="rounded-md bg-accent px-6 py-3 text-center font-semibold text-white">Continue shopping</Link>
        <Link to="/track-order" className="rounded-md border border-stone-300 px-6 py-3 text-center font-semibold">Track this order</Link>
      </div>
    </div>
  );
}
