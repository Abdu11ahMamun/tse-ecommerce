import { useState, type FormEvent } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router';
import Page from '../../components/admin/Page';
import { orderTotal, saveAdminOrder, useOrders, type AdminOrder } from '../../lib/adminData';
import { normalizePhone, zones } from '../../lib/order';
import { money, products } from '../../lib/products';

export default function OrderEdit() {
  const { orderId } = useParams();
  const { orders } = useOrders();
  const order = orders.find((o) => o.number === orderId);
  if (orderId && !order) return <p>Order not found.</p>;
  return <Form key={orderId ?? 'new'} order={order} />;
}

function Form({ order }: { order?: AdminOrder }) {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [lines, setLines] = useState<AdminOrder['lines']>(order?.lines ?? []);
  const [delivery, setDelivery] = useState(order?.delivery ?? zones[0].charge);
  const [pick, setPick] = useState(String(products[0].id));
  const [error, setError] = useState('');
  const draft = { lines, delivery, discount: order?.discount } as AdminOrder;

  function add() {
    const p = products.find((x) => String(x.id) === pick)!;
    const i = lines.findIndex((l) => l.name === p.name && !l.option);
    setLines(i < 0 ? [...lines, { name: p.name, price: p.price, quantity: 1 }] : lines.map((l, j) => (j === i ? { ...l, quantity: l.quantity + 1 } : l)));
    setError('');
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = (k: string) => String(data.get(k) ?? '').trim();
    const phone = normalizePhone(text('phone'));
    if (text('name').length < 2) return setError('Enter the customer name.');
    if (!phone) return setError('Enter a valid mobile number.');
    if (text('address').length < 8) return setError('Enter the full address.');
    if (!lines.length) return setError('Add at least one product.');
    const number = order?.number ?? `TSE-${Date.now().toString().slice(-6)}`;
    saveAdminOrder({ status: 'Pending', placedAt: new Date().toISOString(), ...order, number, name: text('name'), phone, address: text('address'), note: text('note'), lines, delivery });
    navigate(`/admin/orders/${number}`);
  }

  return (
    <Page title={order ? `Edit ${order.number}` : 'New order'} back={['Orders', '/admin/orders']}>
      <form noValidate onSubmit={submit} style={{ display: 'grid', gap: 16, maxWidth: 760 }}>
        <section className="card" style={{ padding: 20, display: 'grid', gap: 12 }}>
          <label className="field">Customer name<input name="name" className="input" defaultValue={order?.name ?? params.get('name') ?? ''} /></label>
          <label className="field">Mobile number<input name="phone" className="input" type="tel" defaultValue={order?.phone ?? params.get('phone') ?? ''} /></label>
          <label className="field">Address<input name="address" className="input" defaultValue={order?.address} /></label>
          <label className="field">Note<input name="note" className="input" defaultValue={order?.note} /></label>
        </section>
        <section className="card" style={{ padding: 20, display: 'grid', gap: 12 }}>
          <div style={{ display: 'flex', gap: 8 }}>
            <select className="input" aria-label="Product" value={pick} onChange={(e) => setPick(e.target.value)}>
              {products.map((p) => <option key={p.id} value={p.id}>{p.name} — {money(p.price)}</option>)}
            </select>
            <button type="button" className="btn btn-outline" onClick={add}>Add product</button>
          </div>
          {lines.map((l, i) => (
            <div key={`${l.name}-${l.option}`} style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
              <span style={{ flex: '1 1 180px' }}>{l.name}{l.option && ` (${l.option})`}</span>
              <input className="input" type="number" min={1} aria-label={`Quantity of ${l.name}`} style={{ width: 90 }} value={l.quantity} onChange={(e) => setLines(lines.map((x, j) => (j === i ? { ...x, quantity: Math.max(1, Math.floor(Number(e.target.value)) || 1) } : x)))} />
              <span>{money(l.price * l.quantity)}</span>
              <button type="button" className="bad" onClick={() => setLines(lines.filter((_, j) => j !== i))}>Remove</button>
            </div>
          ))}
          <label className="field">Delivery
            <select className="input" value={delivery} onChange={(e) => setDelivery(Number(e.target.value))}>
              {zones.map((z) => <option key={z.id} value={z.charge}>{z.label} ({money(z.charge)})</option>)}
              {!zones.some((z) => z.charge === delivery) && <option value={delivery}>{money(delivery)}</option>}
            </select>
          </label>
          <p style={{ fontWeight: 700 }}>Total: {money(orderTotal(draft))}</p>
        </section>
        {error && <p role="alert" className="err">{error}</p>}
        <div><button type="submit" className="btn btn-primary">Save order</button></div>
      </form>
    </Page>
  );
}
