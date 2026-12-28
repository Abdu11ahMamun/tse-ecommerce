import { useState, type FormEvent, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router';
import { stockOf } from '../../lib/adminData';
import { categories } from '../../lib/mock';
import { saveProduct, type Product } from '../../lib/products';

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="field">
      <span style={{ fontSize: 13, fontWeight: 500 }}>{label}</span>
      {children}
      {error && <span role="alert" className="err">{error}</span>}
    </label>
  );
}

export default function ProductForm({ product }: { product?: Product }) {
  const navigate = useNavigate();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [category, setCategory] = useState(product?.category ?? categories[0].slug);
  const variants = product?.options?.values;
  const children = categories.find((c) => c.slug === category)?.children ?? [];

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = (key: string) => String(data.get(key) ?? '').trim();
    const whole = (value: string) => (/^\d+$/.test(value) ? Number(value) : NaN);
    const found: Record<string, string> = {};

    const name = text('name');
    if (name.length < 2) found.name = 'Enter a product name.';
    const prices = (variants ?? [{ label: '' }]).map((v, i) => {
      const price = whole(text(`price${i}`));
      const compare = text(`compare${i}`) ? whole(text(`compare${i}`)) : undefined;
      if (!(price > 0)) found[`price${i}`] = 'Enter a price in whole taka.';
      if (compare !== undefined && !(compare > price)) found[`compare${i}`] = 'Must be more than the price.';
      return { label: v.label, price, compareAt: compare };
    });
    const stock = whole(text('stock'));
    if (Number.isNaN(stock)) found.stock = 'Enter 0 or more.';
    setErrors(found);
    if (Object.keys(found).length) return;

    saveProduct({
      ...product,
      id: product?.id ?? 0,
      slug: product?.slug ?? '',
      name,
      category,
      sub: text('sub') || undefined,
      price: prices[0].price,
      compareAt: prices[0].compareAt,
      options: variants ? { name: product!.options!.name, values: prices } : undefined,
      stock,
      inStock: stock > 0,
      stockLeft: stock > 0 && stock <= 5 ? stock : undefined,
      badge: (text('badge') || undefined) as Product['badge'],
      description: text('description') || undefined,
    });
    navigate('/admin/products');
  }

  return (
    <form noValidate onSubmit={submit} onChange={(e) => setErrors({ ...errors, [(e.target as unknown as HTMLInputElement).name]: '' })} style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 720 }}>
      <Link className="link" to="/admin/products">← Products</Link>
      <h1 className="h1">{product ? 'Edit product' : 'New product'}</h1>
      <section className="card" style={{ padding: 20, display: 'grid', gap: 14 }}>
        <Field label="Name" error={errors.name}><input name="name" className="input" defaultValue={product?.name} aria-invalid={!!errors.name} /></Field>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 14 }}>
          <Field label="Category">
            <select className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
              {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
            </select>
          </Field>
          {children.length > 0 && (
            <Field label="Sub-category">
              <select name="sub" className="input" defaultValue={product?.sub ?? ''}>
                <option value="">None</option>
                {children.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
              </select>
            </Field>
          )}
          <Field label="Badge">
            <select name="badge" className="input" defaultValue={product?.badge ?? ''}>
              <option value="">None</option>
              <option>Best Selling</option>
              <option>New Arrival</option>
            </select>
          </Field>
          <Field label="Stock" error={errors.stock}><input name="stock" className="input" inputMode="numeric" defaultValue={product ? stockOf(product.id) : 0} aria-invalid={!!errors.stock} /></Field>
        </div>
        {(variants ?? [{ label: '', price: product?.price, compareAt: product?.compareAt }]).map((v, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <Field label={`Price (৳)${v.label && ` for ${v.label}`}`} error={errors[`price${i}`]}><input name={`price${i}`} className="input" inputMode="numeric" defaultValue={v.price} aria-invalid={!!errors[`price${i}`]} /></Field>
            <Field label={`Old price (optional)${v.label && ` for ${v.label}`}`} error={errors[`compare${i}`]}><input name={`compare${i}`} className="input" inputMode="numeric" defaultValue={v.compareAt} aria-invalid={!!errors[`compare${i}`]} /></Field>
          </div>
        ))}
        <Field label="Description"><textarea name="description" className="input" rows={4} defaultValue={product?.description} /></Field>
      </section>
      <div style={{ display: 'flex', gap: 10 }}>
        <button type="submit" className="btn btn-primary">Save product</button>
        <Link to="/admin/products" className="btn btn-ghost">Cancel</Link>
      </div>
    </form>
  );
}
