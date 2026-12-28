import { useState, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router';
import Photo from '../../components/Photo';
import { getLandings } from '../../lib/content';
import { shop } from '../../lib/mock';
import { normalizePhone, saveOrder, zones, type Order } from '../../lib/order';
import { money, products, reviews } from '../../lib/products';
import NotFound from '../NotFound';

const input = 'h-12 w-full rounded-md border border-stone-300 bg-white px-3';

export default function LandingPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const page = getLandings().find((l) => l.slug === slug && l.published);
  const product = products.find((p) => String(p.id) === page?.productId);
  if (!page || !product) return <NotFound />;

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = (k: string) => String(data.get(k) ?? '').trim();
    const phone = normalizePhone(text('phone'));
    const zone = zones.find((z) => z.id === text('zone'));
    const quantity = Math.max(1, Math.min(20, Math.floor(Number(text('quantity'))) || 1));
    if (text('name').length < 2 || !phone || text('address').length < 8 || !zone) return setError('Please fill in your name, mobile number, full address and area.');
    const order: Order = { number: `TSE-${Date.now().toString().slice(-6)}`, name: text('name'), phone, address: text('address'), zone, lines: [{ id: product!.id, name: product!.name, price: product!.price, quantity }], subtotal: product!.price * quantity, placedAt: new Date().toISOString() };
    saveOrder(order);
    navigate(`/order/${order.number}/thank-you`, { state: order });
  }

  return (
    <main className="min-h-dvh bg-[#faf8f3] pb-12">
      <header style={{ background: page.color }} className="px-4 py-10 text-center text-white">
        <h1 className="text-3xl font-bold sm:text-4xl">{page.headline}</h1>
        <p className="mt-2 sm:text-lg">{page.subheadline}</p>
        <a href="#order" className="mt-5 inline-block rounded-full bg-white px-7 py-3 font-bold text-stone-900">{page.button}</a>
      </header>
      <div className="mx-auto max-w-xl space-y-6 px-4 pt-6">
        <div className="aspect-square overflow-hidden rounded-2xl bg-white"><Photo src={product.image} name={product.name} /></div>
        <p className="text-center text-xl font-bold">{product.name} — {money(product.price)}</p>
        {page.showPoints && <ul className="space-y-2">{page.points.split('\n').filter(Boolean).map((p) => <li key={p} className="rounded-lg bg-white p-3">✓ {p}</li>)}</ul>}
        {page.showReviews && <div className="space-y-2">{reviews.slice(0, 2).map((r) => <blockquote key={r.name} className="rounded-lg bg-white p-3">“{r.body}” <b>{r.name}</b> <span className="text-xs text-stone-400">(sample review)</span></blockquote>)}</div>}
        <form id="order" onSubmit={submit} noValidate className="space-y-3 rounded-2xl bg-white p-4 shadow">
          <h2 className="text-lg font-bold">{page.button}</h2>
          <input name="name" aria-label="Full name" placeholder="Your name" className={input} />
          <input name="phone" type="tel" aria-label="Mobile number" placeholder="01XXXXXXXXX" className={input} />
          <input name="address" aria-label="Full address" placeholder="Full address" className={input} />
          <select name="zone" aria-label="Delivery area" className={input}><option value="">Delivery area</option>{zones.map((z) => <option key={z.id} value={z.id}>{z.label} ({money(z.charge)})</option>)}</select>
          <input name="quantity" type="number" min={1} max={20} defaultValue={1} aria-label="Quantity" className={input} />
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
          <button type="submit" className="h-12 w-full rounded-md bg-accent font-bold text-white">Confirm order (cash on delivery)</button>
        </form>
        <p className="text-center text-sm text-stone-500">{shop.name} · {shop.phone}</p>
      </div>
    </main>
  );
}
