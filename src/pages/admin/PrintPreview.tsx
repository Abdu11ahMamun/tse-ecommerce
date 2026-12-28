import { useSearchParams } from 'react-router';
import Page from '../../components/admin/Page';
import { orderTotal, useOrders, when } from '../../lib/adminData';
import { shop } from '../../lib/mock';
import { money } from '../../lib/products';
import { loadObject } from '../../lib/storage';

export default function PrintPreview() {
  const [params] = useSearchParams();
  const { orders } = useOrders();
  const label = params.get('type') === 'label';
  const wanted = (params.get('orders') ?? '').split(',');
  const list = orders.filter((o) => wanted.includes(o.number));
  const settings = loadObject('tse-settings-printing', { footer: 'Thank you for your order.', showPhone: true });
  return (
    <Page title={label ? 'Parcel labels' : 'Invoices'} back={['Invoices & labels', '/admin/orders/invoices']} actions={<button type="button" className="btn btn-primary" onClick={() => window.print()}>Print</button>}>
      {list.length === 0 && <p className="muted">No orders selected.</p>}
      <div className="print-area" style={{ display: 'grid', gap: 16 }}>
        {list.map((o) => (
          <article key={o.number} className="card" style={{ padding: 20, maxWidth: label ? 380 : 720, breakInside: 'avoid' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
              <b>{shop.name}{settings.showPhone && ` · ${shop.phone}`}</b><b>{o.number}</b>
            </div>
            <p style={{ marginTop: 10 }}><b>{o.name}</b><br />{o.phone}<br />{o.address}</p>
            {label ? (
              <p style={{ marginTop: 10, fontSize: 20, fontWeight: 700 }}>Collect: {money(o.paid ? 0 : orderTotal(o))}</p>
            ) : (
              <>
                <p className="muted">{when(o.placedAt)}</p>
                <table className="tbl" style={{ marginTop: 8 }}>
                  <thead><tr><th>Item</th><th>Qty</th><th>Price</th></tr></thead>
                  <tbody>{o.lines.map((l) => <tr key={`${l.name}-${l.option}`}><td>{l.name}{l.option && ` (${l.option})`}</td><td>{l.quantity}</td><td>{money(l.price * l.quantity)}</td></tr>)}</tbody>
                </table>
                <p style={{ textAlign: 'right', marginTop: 8 }}>Delivery {money(o.delivery)}{!!o.discount && <> · Discount −{money(o.discount)}</>}<br /><b>Total {money(orderTotal(o))}</b></p>
                <p className="muted">{settings.footer}</p>
              </>
            )}
          </article>
        ))}
      </div>
    </Page>
  );
}
