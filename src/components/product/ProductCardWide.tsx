import { Link, useNavigate } from 'react-router';
import { useCart } from '../../lib/cart';
import { money, type Product } from '../../lib/products';
import Icon from '../Icon';
import ProductImage from './ProductImage';

export default function ProductCardWide({ product }: { product: Product }) {
  const { add } = useCart();
  const navigate = useNavigate();
  const url = `/products/${product.slug}`;
  const save = product.compareAt ? product.compareAt - product.price : 0;
  return (
    <article className="relative flex flex-col overflow-hidden rounded-[8px] bg-white md:flex-row md:items-center">
      <span className="absolute top-0 right-0 z-10 inline-flex h-[23px] items-center gap-1 rounded-[2px_8px] bg-[#ff3f33] px-2 text-[12px] font-semibold text-white"><Icon name="fire" className="size-3.5" /> Best Selling</span>
      <Link to={url} tabIndex={-1} aria-hidden="true" className="block aspect-square overflow-hidden rounded-[8px] md:h-[300px] md:w-[300px] md:shrink-0"><ProductImage product={product} /></Link>
      <div className="flex min-w-0 flex-1 flex-col px-3 pt-[7px] pb-3 md:p-6">
        <h3 className="line-clamp-2 text-[14px] leading-[17px] font-semibold md:text-[20px] md:leading-[26px]"><Link to={url} className="hover:text-accent">{product.name}</Link></h3>
        <p className="mt-2 flex flex-wrap items-baseline gap-x-1.5">
          <span className="text-[14px] font-bold text-accent md:text-[18px]">{money(product.price)}</span>
          {save > 0 && <span className="text-[14px] text-[#767a7a] line-through md:text-[18px]">{money(product.compareAt!)}</span>}
        </p>
        {save > 0 && <span className="mt-1.5 w-fit rounded-full bg-[#bfdb38] px-2 text-[10px] leading-4 font-semibold md:text-[12px] md:leading-[22px]">Save {money(save)}</span>}
        <div className="flex gap-[7px] pt-3 md:mt-[30px] md:pt-0">
          <button type="button" disabled={!product.inStock} onClick={() => add(product)} className="inline-flex h-[30px] w-full items-center justify-center gap-1.5 rounded-[6px] border border-accent px-2 text-[12px] font-semibold text-accent hover:bg-accent-50 disabled:opacity-50 md:h-10 md:w-[132px] md:text-[14px]"><Icon name="bag" className="size-4" /> Add To Cart</button>
          <button type="button" disabled={!product.inStock} onClick={() => { add(product); navigate('/checkout'); }} className="hidden h-10 w-[110px] items-center justify-center rounded-[6px] bg-accent px-2 text-[14px] font-semibold text-white hover:bg-accent-700 disabled:opacity-50 md:inline-flex">Buy now</button>
        </div>
      </div>
    </article>
  );
}
