import { useState } from 'react';
import { Link } from 'react-router';
import AccountForm from '../../components/account/AccountForm';
import { orderTotal, useOrders, when } from '../../lib/adminData';
import { getCustomer, setCustomer } from '../../lib/auth';
import { money } from '../../lib/products';

export default function Account() {
  const [customer, setState] = useState(getCustomer);
  const { orders } = useOrders();
  const signIn = (next: ReturnType<typeof getCustomer>) => {
    setCustomer(next);
    setState(next);
  };

  if (!customer) {
    return (
      <AccountForm
        title="Sign in"
        subtitle="Demo: any mobile number and password will work."
        button="Sign in"
        onDone={(v) => signIn({ name: orders.find((o) => o.phone === v.phone)?.name ?? 'Customer', phone: v.phone, email: '' })}
        fields={[
          { name: 'phone', label: 'Mobile number', type: 'tel', autoComplete: 'tel' },
          { name: 'password', label: 'Password', type: 'password', autoComplete: 'current-password' },
        ]}
      >
        <p><Link to="/account/forgot-password" className="text-accent">Forgot password?</Link></p>
        <p>New here? <Link to="/account/register" className="font-semibold text-accent">Create an account</Link></p>
      </AccountForm>
    );
  }

  const mine = orders.filter((o) => o.phone === customer.phone);
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-bold">Hello, {customer.name}</h1>
      <p className="text-stone-600">{customer.phone}{customer.email && ` · ${customer.email}`}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link to="/wishlist" className="rounded-md border border-stone-300 px-4 py-2 font-semibold">Wishlist</Link>
        <Link to="/track-order" className="rounded-md border border-stone-300 px-4 py-2 font-semibold">Track order</Link>
        <button type="button" onClick={() => signIn(null)} className="rounded-md border border-stone-300 px-4 py-2 font-semibold">Sign out</button>
      </div>
      <h2 className="mt-8 text-lg font-semibold">My orders</h2>
      {mine.length === 0 && <p className="mt-2 text-stone-500">No orders yet. <Link to="/shop" className="text-accent">Start shopping</Link></p>}
      <ul className="mt-3 space-y-3">
        {mine.map((o) => (
          <li key={o.number} className="rounded-xl border border-stone-200 p-4 text-sm">
            <p className="flex justify-between gap-3 font-semibold"><span>{o.number}</span><span>{money(orderTotal(o))}</span></p>
            <p className="text-stone-500">{when(o.placedAt)} · {o.status}</p>
            <p className="mt-1">{o.lines.map((l) => `${l.quantity} × ${l.name}`).join(', ')}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
