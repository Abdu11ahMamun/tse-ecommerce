import { useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { categories, saveCategory } from '../../lib/mock';
import { products } from '../../lib/products';

export default function Categories() {
  const [editing, setEditing] = useState<string | null>(null);
  const [error, setError] = useState('');
  // The list lives outside React, so bump this to redraw after saving.
  const [, setSaved] = useState(0);

  function submit(e: FormEvent<HTMLFormElement>, slug?: string) {
    e.preventDefault();
    const form = e.currentTarget;
    const name = String(new FormData(form).get('name')).trim();
    const taken = categories.some((c) => c.slug !== slug && c.name.toLowerCase() === name.toLowerCase());
    if (name.length < 2 || taken) return setError(taken ? 'That category already exists.' : 'Enter a category name.');
    saveCategory(name, slug);
    setSaved((n) => n + 1);
    setError('');
    setEditing(null);
    form.reset();
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 720 }}>
      <h1 className="h1">Categories</h1>
      <form onSubmit={(e) => submit(e)} style={{ display: 'flex', gap: 10 }}>
        <input name="name" className="input" aria-label="New category name" placeholder="New category name" />
        <button type="submit" className="btn btn-primary">Add category</button>
      </form>
      {error && <p role="alert" className="err">{error}</p>}
      <section className="card" style={{ overflow: 'hidden' }}>
        <table className="tbl">
          <thead><tr><th>Category</th><th>Products</th><th>Actions</th></tr></thead>
          <tbody>
            {categories.map((c) => (
              <tr key={c.slug}>
                <td>
                  {editing === c.slug ? (
                    <form onSubmit={(e) => submit(e, c.slug)} style={{ display: 'flex', gap: 8 }}>
                      <input name="name" className="input" aria-label={`Name of ${c.name}`} defaultValue={c.name} autoFocus />
                      <button type="submit" className="btn btn-primary btn-sm">Save</button>
                    </form>
                  ) : (
                    <>
                      <div className="v">{c.name}</div>
                      {c.children.length > 0 && <div className="k">{c.children.map((s) => s.name).join(', ')}</div>}
                    </>
                  )}
                </td>
                <td>{products.filter((p) => p.category === c.slug).length}</td>
                <td style={{ whiteSpace: 'nowrap' }}>
                  <button type="button" className="link" onClick={() => setEditing(editing === c.slug ? null : c.slug)}>{editing === c.slug ? 'Cancel' : 'Rename'}</button>
                  {' · '}
                  <Link className="link" to={`/admin/products?category=${c.slug}`}>View products</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
