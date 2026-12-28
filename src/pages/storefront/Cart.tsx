import { Link } from 'react-router';
import CartLines from '../../components/cart/CartLines';
import EmptyCart from '../../components/cart/EmptyCart';
import { useCart } from '../../lib/cart';
import { money } from '../../lib/products';

export default function Cart() {
  const { lines, subtotal } = useCart();
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
      <h1 className="mb-6 text-2xl font-bold">Your cart</h1>
      {lines.length === 0 ? (
        <EmptyCart />
      ) : (
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2"><CartLines /></div>
          <aside className="h-fit rounded-2xl border border-stone-200 bg-stone-50 p-5">
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between"><dt>Subtotal</dt><dd className="font-semibold">{money(subtotal)}</dd></div>
              <div className="flex justify-between"><dt>Delivery</dt><dd className="text-stone-500">Calculated at checkout</dd></div>
            </dl>
            <Link to="/checkout" className="mt-5 flex h-12 items-center justify-center rounded-md bg-accent font-semibold text-white hover:bg-accent-700">Proceed to checkout</Link>
            <Link to="/shop" className="mt-3 block text-center text-sm text-stone-600 hover:text-accent">Continue shopping</Link>
          </aside>
        </div>
      )}
    </div>
  );
}
