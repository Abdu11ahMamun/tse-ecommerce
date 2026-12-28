import Photo from '../Photo';
import { maxQuantity, useCart } from '../../lib/cart';
import { money, products } from '../../lib/products';
import Icon from '../Icon';

export default function CartLines() {
  const { lines, setQuantity, remove } = useCart();
  return (
    <ul className="space-y-3">
      {lines.map((l) => (
        <li key={`${l.id}-${l.option}`} className="flex items-center gap-3 rounded-md bg-white p-2 shadow-[0_1px_6px_rgba(0,0,0,.08)]">
          <span className="grid size-14 overflow-hidden shrink-0 place-items-center rounded border border-stone-200 bg-accent-50 text-xl font-bold text-accent" aria-hidden="true"><Photo src={products.find((p) => p.id === l.id)?.image} name={l.name} /></span>
          <div className="min-w-0 flex-1">
            <p className="line-clamp-1 text-[14px]">{l.name} {l.option && <span className="text-[#888]">({l.option})</span>}</p>
            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[13px]">
              <span className="inline-flex items-center overflow-hidden rounded-full bg-stone-100">
                <button type="button" aria-label={`Decrease quantity of ${l.name}`} disabled={l.quantity <= 1} onClick={() => setQuantity(l.id, l.option, l.quantity - 1)} className="grid size-7 place-items-center text-accent disabled:opacity-40">-</button>
                <span className="w-7 text-center font-semibold">{l.quantity}</span>
                <button type="button" aria-label={`Increase quantity of ${l.name}`} disabled={l.quantity >= maxQuantity(l.id)} onClick={() => setQuantity(l.id, l.option, l.quantity + 1)} className="grid size-7 place-items-center text-accent disabled:opacity-40">+</button>
              </span>
              <span>× {money(l.price)} = <strong>{money(l.price * l.quantity)}</strong></span>
            </div>
          </div>
          <button type="button" aria-label={`Remove ${l.name}`} onClick={() => remove(l.id, l.option)} className="grid size-7 shrink-0 place-items-center hover:text-red-600"><Icon name="x" className="size-5" /></button>
        </li>
      ))}
    </ul>
  );
}
