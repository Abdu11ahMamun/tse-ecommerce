import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import CartLines from '../../components/cart/CartLines';
import EmptyCart from '../../components/cart/EmptyCart';
import Icon from '../../components/Icon';
import { useCart } from '../../lib/cart';
import { normalizePhone, saveOrder, zones, type Order } from '../../lib/order';
import { money } from '../../lib/products';
import { getCustomer } from '../../lib/auth';
import { couponDiscount, getCoupons } from '../../lib/content';
import { loadList, loadObject, saveList } from '../../lib/storage';

export type Draft = { phone: string; name: string; items: string; total: number; at: string };

const card = 'rounded-2xl bg-white p-3 shadow-[0_1px_1px_rgba(0,0,0,.1)] md:p-4 lg:p-6';
const title = 'mb-4 border-l-[3px] border-accent pl-2.5 text-[14px] font-semibold md:text-[16px]';
const field = 'h-12 w-full rounded-md border border-stone-300 bg-white px-3.5 text-[15px] placeholder:text-[#888] focus:border-accent focus:outline-none';

type Errors = Partial<Record<'name' | 'phone' | 'address' | 'zone' | 'terms', string>>;

export default function Checkout() {
  const { lines, subtotal, clear } = useCart();
  const navigate = useNavigate();
  const [zoneId, setZoneId] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const zone = zones.find((z) => z.id === zoneId);
  const [code, setCode] = useState('');
  const [couponMessage, setCouponMessage] = useState('');
  const [payment, setPayment] = useState<'cod' | 'online'>('cod');
  const coupon = getCoupons().find((c) => c.code.toUpperCase() === code);
  const discount = coupon ? couponDiscount(coupon, subtotal) : 0;
  const total = subtotal + (zone?.charge ?? 0) - discount;
  const customer = getCustomer();
  const onlinePayment = loadObject('tse-settings-payments', { online: true }).online;

  function applyCoupon(value: string) {
    const next = value.trim().toUpperCase();
    const found = getCoupons().find((c) => c.code.toUpperCase() === next);
    const off = found ? couponDiscount(found, subtotal) : 0;
    setCode(off ? next : '');
    setCouponMessage(off ? `Coupon applied: ${money(off)} off` : 'This coupon cannot be used on this order.');
  }

  // Remember a half-filled checkout so the shop can follow it up.
  function saveDraft(form: HTMLFormElement) {
    const data = new FormData(form);
    const phone = normalizePhone(String(data.get('phone') ?? ''));
    if (!phone) return;
    const rest = loadList<Draft>('tse-incomplete', () => []).filter((d) => d.phone !== phone);
    saveList('tse-incomplete', [{ phone, name: String(data.get('name') ?? ''), items: lines.map((l) => `${l.quantity} × ${l.name}`).join(', '), total: subtotal, at: new Date().toISOString() }, ...rest]);
  }

  function placeOrder(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const text = (key: string) => String(data.get(key) ?? '').trim();
    const phone = normalizePhone(text('phone'));
    const found: Errors = {};
    if (text('name').length < 2) found.name = 'Please enter your full name.';
    if (!phone) found.phone = 'Please enter a valid mobile number, like 017XXXXXXXX.';
    if (text('address').length < 8) found.address = 'Please enter your full address.';
    if (!zone) found.zone = 'Please select your delivery area.';
    if (!data.get('terms')) found.terms = 'Please accept the terms to place your order.';
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first || !zone) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    // No backend yet: the order is only shown on the thank-you page.
    const order: Order = { number: `TSE-${Date.now().toString().slice(-6)}`, name: text('name'), phone, address: text('address'), zone, lines, subtotal, discount, payment, note: text('note'), placedAt: new Date().toISOString() };
    saveOrder(order);
    saveList('tse-incomplete', loadList<Draft>('tse-incomplete', () => []).filter((d) => d.phone !== phone));
    navigate(payment === 'online' ? `/order/${order.number}/pay` : `/order/${order.number}/thank-you`, { state: order });
    clear();
  }

  const error = (key: keyof Errors) => errors[key] && <p className="mt-1 text-[13px] text-red-600" role="alert">{errors[key]}</p>;

  return (
    <div className="bg-[#f4f4f4] pb-24 md:pb-14">
      <h1 className="border-t border-stone-100 bg-white py-3 text-center text-[20px] font-bold md:py-6 md:text-[24px]">Checkout</h1>
      <div className="mx-auto max-w-[1512px] px-2 pt-3 md:px-4 md:pt-6">
        {lines.length === 0 ? (
          <div className={card}><EmptyCart /></div>
        ) : (
          <form noValidate onSubmit={placeOrder} onBlur={(e) => saveDraft(e.currentTarget)} onChange={(e) => {
            // Clear a field's error as soon as it is edited.
            const key = (e.target as unknown as HTMLInputElement).name as keyof Errors;
            if (errors[key]) setErrors({ ...errors, [key]: undefined });
          }} className="grid items-start gap-4 md:gap-5 lg:grid-cols-[1.4fr_1fr]">
            <div className="space-y-4 md:space-y-5">
              <section className={card}>
                <h2 className={title}>Order review</h2>
                <CartLines />
              </section>
              <section className={card}>
                <h2 className={title}>Shipping Address</h2>
                <div className="grid gap-3 md:gap-4 lg:grid-cols-2">
                  <div>
                    <input name="name" defaultValue={customer?.name} aria-label="Full name" autoComplete="name" placeholder="Your full name *" aria-invalid={!!errors.name} className={field} />
                    {error('name')}
                  </div>
                  <div>
                    <input name="phone" defaultValue={customer?.phone} type="tel" inputMode="tel" aria-label="Mobile number" autoComplete="tel" placeholder="017******** *" aria-invalid={!!errors.phone} className={field} />
                    {error('phone')}
                  </div>
                  <input name="email" type="email" aria-label="Email" autoComplete="email" placeholder="example@gmail.com (optional)" className={`${field} lg:col-span-2`} />
                  <div className="lg:col-span-2">
                    <input name="address" aria-label="Full address" autoComplete="street-address" placeholder="House / road / area, thana, district *" aria-invalid={!!errors.address} className={field} />
                    {error('address')}
                  </div>
                  <div className="lg:col-span-2">
                    <select name="zone" aria-label="Delivery area" value={zoneId} onChange={(e) => setZoneId(e.target.value)} aria-invalid={!!errors.zone} className={field}>
                      <option value="">Select delivery area *</option>
                      {zones.map((z) => <option key={z.id} value={z.id}>{z.label} ({money(z.charge)})</option>)}
                    </select>
                    {error('zone')}
                  </div>
                </div>
              </section>
            </div>

            <div className="space-y-4 md:space-y-5">
              <section className={card}>
                <h2 className={title}>Payment method</h2>
                <div className="space-y-2">
                  {([['cod', 'Cash on delivery'], ['online', 'Online payment (demo)']] as const).filter(([id]) => id === 'cod' || onlinePayment).map(([id, label]) => (
                    <label key={id} className={`flex h-11 items-center gap-2.5 rounded-md border px-3 text-[14px] ${payment === id ? 'border-accent bg-accent-50' : 'border-stone-300'}`}>
                      <input type="radio" name="payment" checked={payment === id} onChange={() => setPayment(id)} className="accent-[var(--color-accent)]" />
                      <Icon name="banknotes" className="size-5 text-emerald-600" /> {label}
                    </label>
                  ))}
                </div>
                <div className="mt-4 flex gap-2">
                  <input name="coupon" aria-label="Coupon code" placeholder="Coupon code (try WELCOME10)" className="h-11 min-w-0 flex-1 rounded-md border border-stone-300 px-3 text-[14px] uppercase placeholder:normal-case" />
                  <button type="button" className="h-11 rounded-md border border-accent px-4 text-[14px] font-semibold text-accent" onClick={(e) => applyCoupon((e.currentTarget.previousElementSibling as HTMLInputElement).value)}>Apply</button>
                </div>
                {couponMessage && <p role="status" className="mt-1 text-[13px] text-[#646464]">{couponMessage}</p>}
              </section>
              <section className={card}>
                <dl className="space-y-3 text-[15px]">
                  <div className="flex justify-between"><dt className="text-[#646464]">Sub total</dt><dd>{money(subtotal)}</dd></div>
                  <div className="flex justify-between"><dt className="text-[#646464]">Delivery cost</dt><dd>{zone ? money(zone.charge) : 'Select area'}</dd></div>
                  {discount > 0 && <div className="flex justify-between text-emerald-700"><dt>Discount</dt><dd>−{money(discount)}</dd></div>}
                  <div className="flex justify-between border-t border-stone-100 pt-4 text-[17px] font-semibold"><dt>Total</dt><dd>{money(total)}</dd></div>
                </dl>
              </section>
              <section className={card}>
                <label htmlFor="note" className={`${title} block`}>Special notes <span className="text-[12px] text-[#646464]">(Optional)</span></label>
                <textarea id="note" name="note" rows={2} maxLength={90} className="w-full rounded-md border border-stone-300 px-3 py-2 text-[14px] focus:border-accent focus:outline-none" />
              </section>
              <div>
                <label className="flex items-start gap-2.5 px-1 text-[14px] text-[#444]">
                  <input name="terms" type="checkbox" className="mt-0.5 size-[18px] shrink-0 accent-[var(--color-accent)]" />
                  <span>I have read and agree to the <Link to="/pages/terms" target="_blank" className="text-accent">Terms</Link>, <Link to="/pages/privacy" target="_blank" className="text-accent">Privacy Policy</Link> &amp; <Link to="/pages/returns" target="_blank" className="text-accent">Return Policy</Link>.</span>
                </label>
                {error('terms')}
              </div>
              <div className="fixed inset-x-0 bottom-0 z-40 bg-white px-5 py-3 md:static md:bg-transparent md:p-0">
                <button type="submit" className="flex h-12 w-full items-center justify-center rounded-md bg-accent text-[14px] font-semibold text-white uppercase hover:bg-accent-700">Place order · {money(total)}</button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
