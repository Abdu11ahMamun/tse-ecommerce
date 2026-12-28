import { useState } from 'react';
import type { Product } from '../../lib/products';
import Icon from '../Icon';
import ProductImage from './ProductImage';

export default function Gallery({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const images = product.images ?? [];
  const n = images.length;
  return (
    <>
      <div className="flex flex-col gap-2.5 pt-[18px]">
        {images.map((src, i) => (
          <button key={src} type="button" aria-label={`Show image ${i + 1}`} onClick={() => setActive(i)} className={`size-[50px] overflow-hidden rounded-[4px] border bg-white lg:size-20 ${active === i ? 'border-accent' : 'border-[#232930]/10'}`}>
            <img src={src} alt="" className="size-full object-cover" />
          </button>
        ))}
      </div>
      <div className="relative aspect-[260/274] overflow-hidden rounded-[4px] border border-[#232930]/10 bg-white lg:aspect-[590/608]">
        {n > 0 ? <img src={images[active]} alt={product.name} className="size-full object-cover" /> : <ProductImage product={product} />}
        {n > 1 && (
          <>
            <button type="button" aria-label="Previous" onClick={() => setActive((active - 1 + n) % n)} className="absolute top-1/2 left-3 grid size-8 -translate-y-1/2 place-items-center text-sky-600"><Icon name="chevron-left" /></button>
            <button type="button" aria-label="Next" onClick={() => setActive((active + 1) % n)} className="absolute top-1/2 right-3 grid size-8 -translate-y-1/2 place-items-center text-sky-600"><Icon name="chevron-right" /></button>
          </>
        )}
      </div>
    </>
  );
}
