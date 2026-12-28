import Crud from '../../components/admin/Crud';
import { couponSeed, type Coupon } from '../../lib/content';
import { money } from '../../lib/products';

export default function Coupons() {
  return (
    <Crud<Coupon>
      title="Coupons" sub="Customers type these at checkout." noun="coupon" storeKey="tse-coupons" seed={couponSeed}
      blank={{ type: 'Percent', active: true }}
      fields={[
        { name: 'code', label: 'Code', required: true },
        { name: 'type', label: 'Type', type: 'select', options: ['Percent', 'Fixed amount'] },
        { name: 'value', label: 'Value', type: 'number', required: true },
        { name: 'minimum', label: 'Minimum order (৳)', type: 'number' },
        { name: 'active', label: 'Active', type: 'checkbox' },
      ]}
      columns={[
        ['Code', (c) => <b>{c.code.toUpperCase()}</b>],
        ['Discount', (c) => (c.type === 'Percent' ? `${c.value}%` : money(Number(c.value)))],
        ['Minimum', (c) => money(Number(c.minimum || 0))],
        ['Status', (c) => <span className={`chip ${c.active ? 'c-active' : 'c-draft'}`}>{c.active ? 'Active' : 'Off'}</span>],
      ]}
    />
  );
}
