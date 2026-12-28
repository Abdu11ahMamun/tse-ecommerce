import { Link, useSearchParams } from 'react-router';
import Photo from '../../components/Photo';
import { LOW_STOCK, stockOf } from '../../lib/adminData';
import { categories } from '../../lib/mock';
import { money, products } from '../../lib/products';

const tabs = [
  { key: '', label: 'All products', has: () => true },
  { key: 'low', label: 'Low stock', has: (n: number) => n <= LOW_STOCK },
  { key: 'out', label: 'Out of stock', has: (n: number) => n === 0 },
];

export default function Products() {
  const [params, setParams] = useSearchParams();
  const tab = tabs.find((t) => t.key === (params.get('tab') ?? '')) ?? tabs[0];
  const q = params.get('q') ?? '';
  const category = params.get('category') ?? '';
  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };
  const found = products.filter((p) => tab.has(stockOf(p.id)) && (!category || p.category === category) && p.name.toLowerCase().includes(q.trim().toLowerCase()));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <h1 className="h1">Products</h1>
        <Link to="/admin/products/create" className="btn btn-primary">Add product</Link>
      </div>
      <div className="tabs" role="tablist" aria-label="Product filter" style={{ marginBottom: 0 }}>
        {tabs.map((t) => (
          <button key={t.key} type="button" role="tab" aria-selected={tab === t} className={`tab ${tab === t ? 'on' : ''}`} onClick={() => set('tab', t.key)}>
            {t.label} <span className="muted">({products.filter((p) => t.has(stockOf(p.id))).length})</span>
          </button>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <input className="input" type="search" aria-label="Filter products" placeholder="Search products" value={q} onChange={(e) => set('q', e.target.value)} style={{ maxWidth: 420 }} />
        <select className="input" aria-label="Category" value={category} onChange={(e) => set('category', e.target.value)} style={{ width: 'auto', marginLeft: 'auto' }}>
          <option value="">All categories</option>
          {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </select>
      </div>
      <section className="card" style={{ overflow: 'hidden' }}>
        <div className="scroll-x">
          <table className="tbl" style={{ minWidth: 640 }}>
            <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead>
            <tbody>
              {found.map((p) => (
                <tr key={p.id}>
                  <td>
                    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                      <span className="thumb"><Photo src={p.image} name={p.name} /></span><span className="v">{p.name}</span>
                    </div>
                  </td>
                  <td>{categories.find((c) => c.slug === p.category)?.name}</td>
                  <td>{money(p.price)}</td>
                  <td>{stockOf(p.id) === 0 ? <span className="chip c-cancelled">Out of stock</span> : stockOf(p.id) <= LOW_STOCK ? <span className="chip c-pending">{stockOf(p.id)} left</span> : stockOf(p.id)}</td>
                  <td style={{ whiteSpace: 'nowrap' }}>
                    <Link className="link" to={`/admin/products/${p.id}/edit`} aria-label={`Edit ${p.name}`}>Edit</Link>
                    {' · '}
                    <Link className="link" to={`/products/${p.slug}`}>Open in shop</Link>
                    {' · '}
                    <Link className="link" to={`/admin/products/${p.id}/page`}>Page design</Link>
                  </td>
                </tr>
              ))}
              {found.length === 0 && <tr><td colSpan={5} className="muted">No products found.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
