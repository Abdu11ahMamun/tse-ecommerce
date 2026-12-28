import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { money, searchProducts } from '../../lib/products';
import Icon from '../Icon';

export default function SearchForm({ className = '', initial = '' }: { className?: string; initial?: string }) {
  const navigate = useNavigate();
  const [q, setQ] = useState(initial);
  const [open, setOpen] = useState(false);
  const items = q.trim().length >= 2 ? searchProducts(q).slice(0, 8) : [];
  return (
    <form
      role="search"
      className={`relative ${className}`}
      onSubmit={(e) => {
        e.preventDefault();
        setOpen(false);
        navigate(`/search?q=${encodeURIComponent(q.trim())}`);
      }}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <input type="search" value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); }} autoComplete="off" aria-label="Search products" placeholder="Search in..." className="h-[46px] w-full rounded-lg border border-transparent bg-[#f4f4f4] py-2 pr-11 pl-4 text-sm text-[#232930] placeholder:text-[#232930] focus:border-accent focus:bg-white focus:outline-none" />
      <button type="submit" aria-label="Search" className="absolute top-1/2 right-3 -translate-y-1/2 text-[#232930]">
        <Icon name="search" className="size-6" />
      </button>
      {open && items.length > 0 && (
        <ul className="absolute inset-x-0 top-full z-50 mt-1 max-h-[60vh] overflow-y-auto rounded-lg border border-stone-200 bg-white py-1 shadow-lg">
          {items.map((p) => (
            <li key={p.id}>
              <Link to={`/products/${p.slug}`} onClick={() => { setOpen(false); setQ(''); }} className="flex justify-between gap-3 px-4 py-2 text-sm hover:bg-accent-50 focus:bg-accent-50">
                <span>{p.name}</span><span className="font-semibold text-accent">{money(p.price)}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}
