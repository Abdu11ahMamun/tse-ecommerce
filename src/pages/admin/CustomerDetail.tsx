import { Link, useParams } from 'react-router';
import { chip, customersFrom, orderTotal, useOrders, when } from '../../lib/adminData';
import { money } from '../../lib/products';

export default function CustomerDetail() {
  const { customerId } = useParams();
  const { orders } = useOrders();
  const customer = customersFrom(orders).find((c) => c.phone === customerId);
  if (!customer) return <p>Customer not found. <Link className="link" to="/admin/customers">Back to customers</Link></p>;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Link className="link" to="/admin/customers">← Customers</Link>
      <h1 className="h1">{customer.name}</h1>
      <section className="card" style={{ padding: 20 }}>
        <p><a className="link" href={`tel:${customer.phone}`}>{customer.phone}</a></p>
        <p>{customer.address}</p>
        <p className="muted">{customer.orders.length} orders · {money(customer.spent)} spent</p>
      </section>
      <section className="card" style={{ overflow: 'hidden' }}>
        <div className="scroll-x">
          <table className="tbl" style={{ minWidth: 480 }}>
            <thead><tr><th>Order</th><th>Placed</th><th>Total</th><th>Status</th></tr></thead>
            <tbody>
              {customer.orders.map((o) => (
                <tr key={o.number}>
                  <td><Link className="link" to={`/admin/orders/${o.number}`}>{o.number}</Link></td>
                  <td>{when(o.placedAt)}</td><td>{money(orderTotal(o))}</td>
                  <td><span className={`chip ${chip[o.status]}`}>{o.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
