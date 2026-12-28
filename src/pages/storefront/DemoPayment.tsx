import { useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router';
import { markPaid, payable, savedOrders } from '../../lib/order';
import { money } from '../../lib/products';

export default function DemoPayment() {
  const { attempt } = useParams();
  const method = (useLocation().state as string | null) ?? 'Demo gateway';
  const navigate = useNavigate();
  const [failed, setFailed] = useState(false);
  const order = savedOrders().find((o) => o.number === attempt);
  if (!order) return <p className="p-10 text-center">Payment not found. <Link to="/shop" className="text-accent">Back to shop</Link></p>;
  return (
    <div className="mx-auto max-w-md px-4 py-10">
      <div className="rounded-2xl border-2 border-dashed border-stone-300 p-6 text-center">
        <p className="text-sm font-semibold text-amber-700 uppercase">Test gateway</p>
        <h1 className="mt-2 text-xl font-bold">{method}</h1>
        <p className="mt-3 text-3xl font-bold">{money(payable(order))}</p>
        <p className="mt-1 text-sm text-stone-500">Do not enter any real card or wallet details.</p>
        <div className="mt-6 grid gap-3">
          <button type="button" onClick={() => { markPaid(order.number); navigate(`/order/${order.number}/thank-you`); }} className="h-12 rounded-md bg-accent font-semibold text-white">Simulate successful payment</button>
          <button type="button" onClick={() => setFailed(true)} className="h-12 rounded-md border border-stone-300 font-semibold">Simulate failed payment</button>
        </div>
        {failed && <p role="alert" className="mt-4 text-red-600">Payment failed. <Link to={`/order/${order.number}/pay`} className="underline">Try again</Link></p>}
      </div>
    </div>
  );
}
