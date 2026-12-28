import Crud from '../../components/admin/Crud';
import { money, products } from '../../lib/products';

type Offer = { id: number; name: string; first: string; second: string; price: string; active: boolean };
const seed = (): Offer[] => [{ id: 1, name: 'Honey and ghee pack', first: '1', second: '6', price: '1900', active: true }];
const options = products.map((p): [string, string] => [String(p.id), p.name]);
const name = (id: string) => products.find((p) => String(p.id) === id)?.name ?? '—';

export default function Offers() {
  return (
    <Crud<Offer>
      title="Bundle offers" sub="Two products sold together at one price." noun="offer" storeKey="tse-offers" seed={seed}
      blank={{ first: '1', second: '6', active: true }}
      fields={[
        { name: 'name', label: 'Offer name', required: true },
        { name: 'first', label: 'First product', type: 'select', options },
        { name: 'second', label: 'Second product', type: 'select', options },
        { name: 'price', label: 'Bundle price (৳)', type: 'number', required: true },
        { name: 'active', label: 'Active', type: 'checkbox' },
      ]}
      columns={[
        ['Offer', (o) => <b>{o.name}</b>],
        ['Products', (o) => `${name(o.first)} + ${name(o.second)}`],
        ['Price', (o) => money(Number(o.price))],
        ['Status', (o) => <span className={`chip ${o.active ? 'c-active' : 'c-draft'}`}>{o.active ? 'Active' : 'Off'}</span>],
      ]}
    />
  );
}
