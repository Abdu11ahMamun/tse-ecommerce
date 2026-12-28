import { useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import type { Product } from '../../lib/products';
import Icon from '../Icon';
import ProductCard from '../product/ProductCard';
import { Check, FilterBox, flags } from './Filters';

const sorts = [
  { key: 'popular', label: 'Default Sorting' },
  { key: 'newest', label: 'Newest' },
  { key: 'price_asc', label: 'Price: low to high' },
  { key: 'price_desc', label: 'Price: high to low' },
];
const perPageChoices = [12, 24, 36, 48];
const panel = 'rounded-md bg-white shadow-[0_1px_4px_rgba(0,0,0,.05)]';
const select = 'h-10 rounded-[4px] border border-stone-200 bg-white px-2.5 text-[13px] focus:border-accent focus:outline-none';

const matches = (p: Product, flag: string) =>
  (flag === 'best' && p.badge === 'Best Selling') || (flag === 'new' && p.badge === 'New Arrival') || (flag === 'offer' && !!p.compareAt);

type Props = { title: string; items: Product[]; children?: { name: string; slug: string }[] };

// Filters, sorting and page number live in the address bar, so a list can be shared or reloaded.
export default function ProductListing({ title, items, children = [] }: Props) {
  const [params, setParams] = useSearchParams();
  const [drawer, setDrawer] = useState(false);

  const prices = items.map((p) => p.price);
  const low = prices.length ? Math.min(...prices) : 0;
  const high = prices.length ? Math.max(...prices) : 0;
  const number = (key: string, fallback: number) => {
    const n = Number(params.get(key));
    return params.has(key) && Number.isFinite(n) ? Math.min(Math.max(n, low), high) : fallback;
  };
  const min = number('min', low);
  const max = number('max', high);
  const sub = params.getAll('sub');
  const flag = params.getAll('flag');
  const sort = params.get('sort') ?? 'popular';
  const perPage = perPageChoices.find((n) => n === Number(params.get('per_page'))) ?? 24;
  const active = sub.length + flag.length + (min > low || max < high ? 1 : 0);

  // Any change except paging goes back to page 1.
  function change(edit: (next: URLSearchParams) => void) {
    const next = new URLSearchParams(params);
    next.delete('page');
    edit(next);
    setParams(next, { replace: true });
  }
  const set = (key: string, value: string) => change((n) => n.set(key, value));
  const toggle = (key: string, value: string) =>
    change((n) => {
      const values = n.getAll(key);
      n.delete(key);
      (values.includes(value) ? values.filter((v) => v !== value) : [...values, value]).forEach((v) => n.append(key, v));
    });
  const clear = () => change((n) => ['sub', 'flag', 'min', 'max'].forEach((k) => n.delete(k)));

  const found = items
    .filter((p) => (!sub.length || sub.includes(p.sub ?? '')) && p.price >= min && p.price <= max && (!flag.length || flag.some((f) => matches(p, f))))
    .sort((a, b) =>
      sort === 'price_asc' ? a.price - b.price
      : sort === 'price_desc' ? b.price - a.price
      : sort === 'newest' ? b.id - a.id
      : Number(b.badge === 'Best Selling') - Number(a.badge === 'Best Selling'),
    );
  const pages = Math.max(1, Math.ceil(found.length / perPage));
  const page = Math.min(Math.max(1, Number(params.get('page')) || 1), pages);
  const percent = (v: number) => ((v - low) / (high - low || 1)) * 100;

  return (
    <div className="bg-[#f4f4f4] pb-14">
      <div className="mx-auto max-w-[1512px] px-4">
        <div className="flex flex-wrap items-center justify-between gap-2 py-4">
          <h1 className="text-[22px] font-medium sm:text-[26px]">{title}</h1>
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] text-[#444]">
            <Link to="/" className="hover:text-accent">Home</Link>
            <Icon name="chevron-right" className="size-3" />
            <span aria-current="page">{title}</span>
          </nav>
        </div>

        <div className="grid items-start gap-5 lg:grid-cols-[290px_1fr]">
          {drawer && <div className="fixed inset-0 z-[55] bg-black/40 lg:hidden" onClick={() => setDrawer(false)} />}
          <aside aria-label="Filters" className={`fixed inset-y-0 left-0 z-[56] w-[85%] max-w-xs space-y-2.5 overflow-y-auto bg-[#f4f4f4] p-3 lg:static lg:z-auto lg:block lg:w-auto lg:max-w-none lg:overflow-visible lg:p-0 ${drawer ? '' : 'hidden'}`}>
            <button type="button" onClick={() => setDrawer(false)} className="flex w-full items-center justify-end gap-1 py-1 text-[14px] lg:hidden">Close <Icon name="x" className="size-4" /></button>
            {children.length > 0 && (
              <FilterBox title="Filter by category">
                <div className="space-y-2.5">{children.map((c) => <Check key={c.slug} label={c.name} checked={sub.includes(c.slug)} onChange={() => toggle('sub', c.slug)} />)}</div>
              </FilterBox>
            )}
            {high > low && (
              <FilterBox title="Price range">
                <div className="flex justify-between px-1 text-[13px]"><span>৳ {min}</span><span>৳ {max}</span></div>
                <div className="relative mx-2 mt-3 h-5">
                  <div className="absolute top-1/2 h-1 w-full -translate-y-1/2 rounded bg-stone-200" />
                  <div className="absolute top-1/2 h-1 -translate-y-1/2 rounded bg-accent" style={{ left: `${percent(min)}%`, right: `${100 - percent(max)}%` }} />
                  <input type="range" aria-label="Minimum price" min={low} max={high} value={min} onChange={(e) => set('min', String(Math.min(Number(e.target.value), max)))} className="hs-range absolute inset-0 w-full" />
                  <input type="range" aria-label="Maximum price" min={low} max={high} value={max} onChange={(e) => set('max', String(Math.max(Number(e.target.value), min)))} className="hs-range absolute inset-0 w-full" />
                </div>
              </FilterBox>
            )}
            <FilterBox title="Product flag">
              <div className="space-y-2.5">{flags.map((f) => <Check key={f.key} label={f.label} checked={flag.includes(f.key)} onChange={() => toggle('flag', f.key)} />)}</div>
            </FilterBox>
            {active > 0 && <button type="button" onClick={clear} className={`${panel} w-full py-3 text-[13px] font-semibold text-accent`}>Clear filters ({active})</button>}
          </aside>

          <div className="min-w-0">
            <div className={`${panel} flex items-center justify-between gap-2 p-3`}>
              <div className="flex items-center gap-2.5">
                <button type="button" onClick={() => setDrawer(true)} className="inline-flex h-10 items-center gap-1.5 rounded-[4px] border border-stone-200 px-3 text-[13px] lg:hidden"><Icon name="more" className="size-4" />Filters{active > 0 && ` (${active})`}</button>
                <label htmlFor="sort" className="hidden text-[14px] font-semibold sm:inline">Sort By :</label>
                <select id="sort" aria-label="Sort by" value={sort} onChange={(e) => set('sort', e.target.value)} className={select}>
                  {sorts.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
                </select>
              </div>
              <div className="flex items-center gap-3">
                <span className="hidden text-[13px] text-[#888] md:inline">{found.length} {found.length === 1 ? 'product' : 'products'}</span>
                <select aria-label="Products per page" value={perPage} onChange={(e) => set('per_page', e.target.value)} className={`${select} hidden text-accent sm:block`}>
                  {perPageChoices.map((n) => <option key={n} value={n}>{n === 24 ? 'Default' : n}</option>)}
                </select>
              </div>
            </div>

            {found.length === 0 ? (
              <p className={`${panel} mt-5 py-20 text-center text-[#646464]`}>{items.length ? 'No products match these filters.' : 'No products here yet.'}</p>
            ) : (
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:gap-[18px] xl:grid-cols-4">
                {found.slice((page - 1) * perPage, page * perPage).map((p) => <ProductCard key={p.id} product={p} />)}
              </div>
            )}

            {pages > 1 && (
              <nav aria-label="Pages" className="mt-8 flex justify-center gap-2">
                {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                  <button key={n} type="button" aria-current={n === page ? 'page' : undefined} onClick={() => { const next = new URLSearchParams(params); next.set('page', String(n)); setParams(next); window.scrollTo(0, 0); }} className={`size-10 rounded-[4px] border text-[14px] ${n === page ? 'border-accent bg-accent text-white' : 'border-stone-200 bg-white'}`}>{n}</button>
                ))}
              </nav>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
