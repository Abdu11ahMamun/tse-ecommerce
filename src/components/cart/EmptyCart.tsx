import { Link } from 'react-router';
import Icon from '../Icon';

export default function EmptyCart() {
  return (
    <div className="py-16 text-center">
      <Icon name="bag" className="mx-auto size-12 text-stone-300" />
      <p className="mt-3 text-[14px] text-[#646464]">Your cart is empty.</p>
      <Link to="/shop" className="mt-4 inline-flex h-10 items-center rounded-md bg-accent px-5 text-sm font-semibold text-white">Start shopping</Link>
    </div>
  );
}
