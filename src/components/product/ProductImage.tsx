import { useState } from 'react';
import type { Product } from '../../lib/products';

export default function ProductImage({ product }: { product: Product }) {
  const [failed, setFailed] = useState('');
  if (product.image && failed !== product.image) return <img src={product.image} alt={product.name} loading="lazy" onError={() => setFailed(product.image!)} className="size-full object-cover" />;
  // Placeholder when there is no photo or it cannot be loaded.
  return <span className="grid size-full place-items-center bg-accent-50 text-5xl font-bold text-accent" aria-hidden="true">{product.name[0]}</span>;
}
