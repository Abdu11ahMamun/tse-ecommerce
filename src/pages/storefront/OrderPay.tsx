import { Link, useNavigate, useParams } from 'react-router';
import { payable, savedOrders } from '../../lib/order';
import { money } from '../../lib/products';

const methods = ['Mobile wallet (demo)', 'Debit or credit card (demo)'];

export default function OrderPay() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const order = savedOrders().find((o) => o.number === orderId);
  if (!order) return <p className="p-10 text-center">Order not found. <Link to="/shop" className="text-accent">Back to shop</Link></p>;
  return (
    <div className="mx-auto max-w-md px-4 py-10">
      <h1 className="text-2xl font-bold">Pay for order {order.number}</h1>
      <p className="mt-2 text-3xl font-bold text-accent">{money(payable(order))}</p>
      <p className="mt-1 text-sm text-stone-500">Demo payment. No money is taken.</p>
      <div className="mt-6 space-y-3">
        {methods.map((m) => (
          <button key={m} type="button" onClick={() => navigate(`/pay/demo/${order.number}`, { state: m })} className="h-14 w-full rounded-lg border border-stone-300 font-semibold hover:border-accent">{m}</button>
        ))}
      </div>
      <Link to={`/order/${order.number}/thank-you`} className="mt-5 block text-center text-sm underline">Pay cash on delivery instead</Link>
    </div>
  );
}
