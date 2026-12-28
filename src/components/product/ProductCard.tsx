import { Link } from 'react-router';
import { useCart } from '../../lib/cart';
import { money, type Product } from '../../lib/products';
import Icon from '../Icon';
import ProductImage from './ProductImage';

export default function ProductCard({ product, className = '' }: { product: Product; className?: string }) {
  const { add } = useCart();
  const url = `/products/${product.slug}`;
  const save = product.compareAt ? Math.round((1 - product.price / product.compareAt) * 100) : 0;
  return (
    <article className={`group relative flex flex-col rounded-[4px] border border-[#ccc] bg-white p-2 transition hover:shadow-[0_4px_16px_rgba(0,0,0,.08)] ${className}`}>
      <Link to={url} tabIndex={-1} aria-hidden="true" className="relative block aspect-square overflow-hidden lg:aspect-[263/237]">
        <ProductImage product={product} />
        {product.badge && <span className="absolute top-1.5 left-1.5 rounded-[4px] bg-accent px-1.5 text-[10px] leading-5 text-white">{product.badge}</span>}
        {save > 0 && product.inStock && <span className="absolute top-1.5 right-1.5 rounded-[4px] bg-[#32b97e] px-1.5 text-[10px] leading-5 text-white">Save {save}%</span>}
        {!product.inStock && <span className="absolute inset-x-0 bottom-0 bg-stone-900/70 py-1.5 text-center text-xs font-semibold text-white">Out of stock</span>}
      </Link>
      <div className="flex flex-1 flex-col pt-2.5">
        <h3 className="line-clamp-2 text-[14px] leading-[18px] font-medium lg:text-[16px] lg:leading-[22px]"><Link to={url} className="hover:text-accent">{product.name}</Link></h3>
        <div className="mt-auto flex flex-wrap items-baseline gap-x-2 pt-3">
          <span className="text-[16px] font-semibold text-accent">{money(product.price)}</span>
          {product.compareAt && <span className="text-[16px] text-[#aaa] line-through">{money(product.compareAt)}</span>}
        </div>
        <button type="button" disabled={!product.inStock} onClick={() => add(product)} className="mt-[13px] inline-flex h-[34px] w-full items-center justify-center gap-1.5 rounded-[4px] border border-accent bg-white px-2 text-[12px] font-semibold text-accent transition hover:bg-accent hover:text-white disabled:cursor-not-allowed disabled:border-stone-300 disabled:text-stone-400 disabled:hover:bg-white lg:h-10 lg:text-[14px]">
          <Icon name="bag" className="size-4" /> Add To Cart
        </button>
      </div>
    </article>
  );
}
