import type { Product } from '../../lib/products';

export default function ProductImage({ product }: { product: Product }) {
  if (product.image) return <img src={product.image} alt={product.name} loading="lazy" className="size-full object-cover" />;
  // Placeholder until there are product photos.
  return <span className="grid size-full place-items-center bg-accent-50 text-5xl font-bold text-accent" aria-hidden="true">{product.name[0]}</span>;
}
