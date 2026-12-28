import { products } from '../../lib/products';
import ProductCardWide from '../product/ProductCardWide';

const top = products.filter((p) => p.badge === 'Best Selling').slice(0, 4);

export default function BestSellers() {
  return (
    <section className="mx-auto max-w-[1512px] px-3 pt-8 lg:px-4">
      <h2 className="text-center text-[20px] font-semibold sm:text-[28px]">Top Selling Products</h2>
      <div className="mt-4 grid grid-cols-2 gap-3 lg:mt-8 lg:gap-6">
        {top.map((p) => <ProductCardWide key={p.id} product={p} />)}
      </div>
    </section>
  );
}
