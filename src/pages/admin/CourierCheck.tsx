import { useState, type FormEvent } from 'react';
import Page from '../../components/admin/Page';
import { useOrders } from '../../lib/adminData';
import { normalizePhone } from '../../lib/order';

export default function CourierCheck() {
  const { orders } = useOrders();
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = normalizePhone(String(new FormData(e.currentTarget).get('phone')));
    setPhone(found);
    setError(found ? '' : 'Enter a valid mobile number.');
  }
  // Made-up courier history, stable for each number.
  const seed = [...phone].reduce((n, c) => n + Number(c), 0);
  const total = 4 + (seed % 9);
  const returned = seed % 4;
  const ratio = Math.round(((total - returned) / total) * 100);
  const mine = orders.filter((o) => o.phone === phone);
  return (
    <Page title="Fraud check" sub="Courier history below is sample data.">
      <form onSubmit={submit} style={{ display: 'flex', gap: 8, maxWidth: 480 }}>
        <input name="phone" type="tel" className="input" aria-label="Mobile number" placeholder="01XXXXXXXXX" />
        <button type="submit" className="btn btn-primary">Check</button>
      </form>
      {error && <p role="alert" className="err">{error}</p>}
      {phone && (
        <section className="card" style={{ padding: 20, maxWidth: 480 }}>
          <p className="v">{phone}</p>
          <p style={{ fontSize: 32, fontWeight: 700 }}>{ratio}% delivered</p>
          <p><span className={`risk ${ratio < 60 ? 'high' : ratio < 80 ? 'med' : ''}`}>{ratio < 60 ? 'High risk' : ratio < 80 ? 'Medium risk' : 'Low risk'}</span></p>
          <p>{total} parcels, {returned} returned (sample)</p>
          <p className="muted">In this shop: {mine.length} orders, {mine.filter((o) => o.status === 'Cancelled').length} cancelled</p>
        </section>
      )}
    </Page>
  );
}
