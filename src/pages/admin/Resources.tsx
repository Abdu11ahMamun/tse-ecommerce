import Page from '../../components/admin/Page';
import { products } from '../../lib/products';

function browserUse() {
  try {
    return Math.ceil(Object.keys(localStorage).reduce((n, k) => n + k.length + (localStorage.getItem(k)?.length ?? 0), 0) / 1024);
  } catch {
    return 0;
  }
}

export default function Resources() {
  const rows = [
    ['Demo data in this browser', browserUse(), 5120, 'KB'],
    ['Products', products.length, 1000, ''],
    ['Server storage (sample)', 2.4, 20, 'GB'],
  ] as const;
  return (
    <Page title="Resource usage">
      <section className="card" style={{ padding: 20, maxWidth: 560, display: 'grid', gap: 16 }}>
        {rows.map(([label, used, max, unit]) => (
          <label key={label} style={{ display: 'grid', gap: 4 }}>
            <span style={{ display: 'flex', justifyContent: 'space-between' }}><span>{label}</span><span className="muted">{used} of {max} {unit}</span></span>
            <meter min={0} max={max} value={used} style={{ width: '100%' }} />
          </label>
        ))}
      </section>
    </Page>
  );
}
