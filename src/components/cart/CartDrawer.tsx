import { useEffect } from 'react';
import { Link } from 'react-router';
import { useCart } from '../../lib/cart';
import { money } from '../../lib/products';
import Icon from '../Icon';
import CartLines from './CartLines';
import EmptyCart from './EmptyCart';

export default function CartDrawer() {
  const { lines, subtotal, drawerOpen, setDrawerOpen } = useCart();

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setDrawerOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen, setDrawerOpen]);

  if (!drawerOpen) return null;
  const message = `I want to order: ${lines.map((l) => `${l.name}${l.option ? ` (${l.option})` : ''} x ${l.quantity}`).join(', ')}. Total ${money(subtotal)}`;

  return (
    <>
      <div className="fixed inset-0 z-[60] bg-black/40" onClick={() => setDrawerOpen(false)} />
      {/* Any link tap closes the drawer. */}
      <aside role="dialog" aria-modal="true" aria-label="Shopping cart" onClick={(e) => (e.target as HTMLElement).closest('a') && setDrawerOpen(false)} className="fixed inset-y-0 right-0 z-[61] flex w-full max-w-[400px] flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-stone-100 px-6 py-3.5">
          <p className="text-[14px] font-semibold tracking-wide uppercase">Shopping cart</p>
          <button type="button" autoFocus onClick={() => setDrawerOpen(false)} className="inline-flex items-center gap-1.5 text-[14px] hover:text-accent">Close <Icon name="arrow-right" className="size-4" /></button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-5">{lines.length ? <CartLines /> : <EmptyCart />}</div>
        {lines.length > 0 && (
          <div className="space-y-2.5 border-t border-stone-100 px-6 py-4">
            <p className="flex items-center justify-between text-[14px]"><span>Total:</span><strong className="text-[18px]">{money(subtotal)}</strong></p>
            <Link to="/checkout" className="flex h-11 items-center justify-center rounded-md bg-accent text-[14px] font-semibold text-white uppercase hover:bg-accent-700">Checkout</Link>
            <Link to="/cart" className="flex h-11 items-center justify-center rounded-md border border-accent text-[14px] font-semibold text-accent uppercase">View cart</Link>
            <a href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener" className="flex h-11 items-center justify-center rounded-md bg-[#20a564] text-[14px] font-semibold text-white">Order On WhatsApp</a>
          </div>
        )}
      </aside>
    </>
  );
}
