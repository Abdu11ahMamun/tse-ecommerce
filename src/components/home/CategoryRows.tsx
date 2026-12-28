import { categories } from '../../lib/mock';
import { products } from '../../lib/products';
import Carousel from '../Carousel';
import ProductCard from '../product/ProductCard';
import SectionHead from '../SectionHead';

export default function CategoryRows() {
  return categories.slice(0, 2).map((c) => (
    <section key={c.slug} className="mx-auto max-w-[1512px] px-3 pt-8 lg:px-4">
      <SectionHead title={c.name} to={`/category/${c.slug}`} />
      <Carousel label={c.name} className="mt-7" gap="gap-5">
        {products.filter((p) => p.category === c.slug).map((p) => (
          <ProductCard key={p.id} product={p} className="w-[calc((100%-20px)/2)] shrink-0 snap-start sm:w-[calc((100%-40px)/3)] lg:w-[calc((100%-80px)/5)]" />
        ))}
      </Carousel>
    </section>
  ));
}
