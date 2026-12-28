import { useState } from 'react';
import { reviews, type Product } from '../../lib/products';

const card = 'mt-6 rounded-md bg-white p-6 shadow-[0_2px_4px_rgba(0,0,0,.08)]';

export default function ProductTabs({ product }: { product: Product }) {
  const [tab, setTab] = useState<'description' | 'reviews' | 'questions'>('description');
  const tabs = [
    ['description', 'Description'],
    ['reviews', `Customer Reviews (${reviews.length})`],
    ['questions', 'Questions (0)'],
  ] as const;
  return (
    <div className="mt-10">
      <div role="tablist" className="flex gap-3 overflow-x-auto rounded-md bg-white p-2.5 shadow-[0_2px_4px_rgba(0,0,0,.08)]">
        {tabs.map(([key, label]) => (
          <button key={key} type="button" role="tab" aria-selected={tab === key} onClick={() => setTab(key)} className={`rounded-[4px] bg-[#f4f4f4] px-4 py-3 text-[14px] font-semibold whitespace-nowrap sm:px-6 ${tab === key ? '' : 'text-[#646464] opacity-70'}`}>{label}</button>
        ))}
      </div>
      {tab === 'description' && (
        <section className={card}>
          <h2 className="text-[16px] font-bold">Product details</h2>
          <p className="mt-4 text-[14px] leading-relaxed">{product.description ?? 'Product details will be added here.'}</p>
        </section>
      )}
      {tab === 'reviews' && (
        <section className={card}>
          <ul className="divide-y divide-stone-200">
            {reviews.map((r) => (
              <li key={r.name} className="py-4 first:pt-0 last:pb-0">
                <p className="text-[15px] font-medium">{r.name} <span className="ml-2 text-amber-400" aria-label={`${r.rating} out of 5 stars`}>{'★'.repeat(r.rating)}</span></p>
                <p className="mt-1 text-[14px] text-[#555]">{r.body}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      {tab === 'questions' && <section className={`${card} text-[14px] text-[#646464]`}>No questions yet.</section>}
    </div>
  );
}
