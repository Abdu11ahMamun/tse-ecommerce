import { Link } from 'react-router';
import ProductCard from '../../components/product/ProductCard';
import { useCart } from '../../lib/cart';
import { products } from '../../lib/products';

export default function Wishlist() {
  const { wishlist, toggleWishlist } = useCart();
  const items = products.filter((p) => wishlist.includes(p.id));
  return (
    <div className="bg-[#faf8f3]">
      <div className="mx-auto max-w-[1512px] px-4 py-8 sm:py-12">
        <h1 className="border-b border-[#ddd] pb-3 text-[20px] font-bold">Wishlist</h1>
        {items.length === 0 ? (
          <p className="py-16 text-center text-[#888]">Your wishlist is empty. <Link to="/shop" className="font-semibold text-accent">Browse products</Link></p>
        ) : (
          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {items.map((p) => (
              <div key={p.id} className="flex flex-col">
                <ProductCard product={p} className="flex-1" />
                <button type="button" onClick={() => toggleWishlist(p.id)} aria-label={`Remove ${p.name} from wishlist`} className="py-2 text-[13px] text-[#888] underline hover:text-red-600">Remove</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
