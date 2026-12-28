import { useState } from 'react';
import { Link } from 'react-router';
import { products } from '../../lib/products';
import ProductCard from '../product/ProductCard';
import SectionHead from '../SectionHead';

const button = 'inline-flex h-11 items-center rounded-full border-2 border-accent px-7 text-[14px] font-semibold text-accent uppercase hover:bg-accent hover:text-white';

export default function AllProducts() {
  const [shown, setShown] = useState(10);
  return (
    <section className="mx-auto max-w-[1512px] px-3 pt-8 lg:px-4">
      <SectionHead title="All Products" to="/shop" />
      <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5 lg:gap-5">
        {products.slice(0, shown).map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
      <div className="mt-8 text-center">
        {shown < products.length
          ? <button type="button" className={button} onClick={() => setShown(shown + 10)}>Load more</button>
          : <Link to="/shop" className={button}>View all items</Link>}
      </div>
    </section>
  );
}
