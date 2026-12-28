import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useCart } from '../../lib/cart';
import { shop } from '../../lib/mock';
import { money, type Product } from '../../lib/products';
import Icon from '../Icon';

const button = 'inline-flex h-10 items-center justify-center gap-1.5 rounded-md px-2 text-[12px] font-semibold whitespace-nowrap text-white disabled:opacity-50 sm:h-11 sm:text-[14px]';

export default function Purchase({ product }: { product: Product }) {
  const { lines, add, remove, wishlist, toggleWishlist } = useCart();
  const navigate = useNavigate();
  const [option, setOption] = useState(product.options?.values[0]);
  const [quantity, setQuantity] = useState(1);
  const price = option?.price ?? product.price;
  const compareAt = option ? option.compareAt : product.compareAt;
  const inCart = lines.some((l) => l.id === product.id && l.option === option?.label);
  const wished = wishlist.includes(product.id);
  const soldOut = !product.inStock;
  const round = 'grid size-6 place-items-center rounded-full bg-[#f4f4f4] disabled:opacity-40 sm:size-7';

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-4 border-b border-stone-200 pb-3">
        <span className="text-[18px] font-semibold text-accent sm:text-[26px]">{money(price)}</span>
        {compareAt && (
          <>
            <span className="text-[16px] text-[#aaa] line-through sm:text-[21px]">{money(compareAt)}</span>
            <span className="rounded-[4px] bg-[#32b97e] px-1.5 py-0.5 text-[12px] font-semibold text-white">Save {Math.round((1 - price / compareAt) * 100)}%</span>
          </>
        )}
      </div>

      {product.options && (
        <fieldset className="mt-5">
          <legend className="mb-2 text-[14px] text-[#646464]">{product.options.name}: <span className="font-semibold text-[#232930]">{option?.label}</span></legend>
          <div className="flex flex-wrap gap-2">
            {product.options.values.map((v) => (
              <button key={v.label} type="button" aria-pressed={v === option} onClick={() => setOption(v)} className={`min-w-14 rounded-[4px] border px-4 py-2 text-[14px] font-medium ${v === option ? 'border-accent bg-accent-50 text-accent' : 'border-[#ccc] text-[#444] hover:border-accent'}`}>{v.label}</button>
            ))}
          </div>
        </fieldset>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-6 sm:gap-10">
        <span className="text-[14px] text-[#646464]">Quantity:</span>
        <div className="flex h-10 w-[140px] items-center justify-between rounded-[4px] border border-[#ccc] px-2 sm:h-11">
          <button type="button" aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => setQuantity(quantity - 1)} className={round}><Icon name="minus" className="size-3.5" /></button>
          <span aria-live="polite" className="text-[16px] font-medium">{quantity}</span>
          <button type="button" aria-label="Increase quantity" disabled={quantity >= (product.stockLeft ?? 99)} onClick={() => setQuantity(quantity + 1)} className={`${round} text-accent`}><Icon name="plus" className="size-3.5" /></button>
        </div>
        {soldOut && <span className="text-[14px] font-semibold text-red-600">Out of stock</span>}
        {!soldOut && product.stockLeft && <span className="text-[13px] font-semibold text-accent">Hurry! Only {product.stockLeft} left.</span>}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <button type="button" disabled={soldOut} onClick={() => (inCart ? remove(product.id, option?.label) : add(product, quantity, option))} className={`${button} bg-accent uppercase hover:bg-accent-700`}>
          <Icon name="bag" className="size-4" /> {inCart ? 'Remove from cart' : 'Add to cart'}
        </button>
        <button type="button" disabled={soldOut} onClick={() => { if (!inCart) add(product, quantity, option); navigate('/checkout'); }} className={`${button} bg-[#05211f] uppercase hover:bg-black`}>Buy now</button>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <a href={`https://wa.me/?text=${encodeURIComponent(`I'm interested in: ${product.name}${option ? ` (${option.label})` : ''}, ${money(price)}`)}`} target="_blank" rel="noopener" className={`${button} bg-[#20a564]`}><Icon name="chat" className="size-4" /> Order On WhatsApp</a>
        <a href={`tel:${shop.phone}`} className={`${button} bg-[#1f3c8c]`}><Icon name="phone" className="size-4" /> Call For Order</a>
      </div>
      <button type="button" aria-pressed={wished} onClick={() => toggleWishlist(product.id)} className="mt-4 inline-flex h-10 items-center gap-2 rounded-[4px] border border-stone-300 px-3 text-[14px]">
        <Icon name="heart" className={`size-4 ${wished ? 'fill-accent text-accent' : ''}`} /> {wished ? 'In wishlist' : 'Wishlist'}
      </button>
    </div>
  );
}
