import { Link, useParams } from 'react-router';
import Carousel from '../../components/Carousel';
import Icon from '../../components/Icon';
import Gallery from '../../components/product/Gallery';
import ProductCard from '../../components/product/ProductCard';
import ProductTabs from '../../components/product/ProductTabs';
import Purchase from '../../components/product/Purchase';
import SectionHead from '../../components/SectionHead';
import { categories } from '../../lib/mock';
import { products } from '../../lib/products';
import NotFound from '../NotFound';

export default function Product() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);
  if (!product) return <NotFound />;
  const category = categories.find((c) => c.slug === product.category);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id);

  return (
    <div key={product.id} className="bg-[#f9f9f9] pb-14">
      <div className="mx-auto max-w-[1512px] px-4">
        <nav aria-label="Breadcrumb" className="py-3 text-[13px]">
          <ol className="flex flex-wrap items-center gap-1">
            <li><Link to="/" className="hover:text-accent">Home</Link></li>
            <li aria-hidden="true"><Icon name="chevron-right" className="size-2.5 text-[#646464]" /></li>
            {category && (
              <>
                <li><Link to={`/category/${category.slug}`} className="hover:text-accent">{category.name}</Link></li>
                <li aria-hidden="true"><Icon name="chevron-right" className="size-2.5 text-[#646464]" /></li>
              </>
            )}
            <li aria-current="page" className="text-[#646464]">{product.name}</li>
          </ol>
        </nav>

        <div className="rounded-xl bg-white p-3 shadow-[0_2px_4px_rgba(0,0,0,.10)] sm:p-6">
          <div className="grid grid-cols-[50px_minmax(0,1fr)] gap-4 lg:grid-cols-[80px_minmax(0,590px)_minmax(0,1fr)]">
            <Gallery product={product} />
            <div className="col-span-2 lg:col-span-1 lg:pl-8">
              <h1 className="text-[18px] leading-[1.2] font-medium sm:text-[24px]">{product.name}</h1>
              <div className="mt-3"><Purchase product={product} /></div>
              {product.highlights && (
                <ul className="mt-4 list-disc space-y-1 pl-5 text-[14px]">
                  {product.highlights.split('\n').filter(Boolean).map((h) => <li key={h}>{h}</li>)}
                </ul>
              )}
            </div>
          </div>
        </div>

        <ProductTabs product={product} />

        {related.length > 0 && (
          <section className="mt-12">
            <SectionHead title="Related Products" to={`/category/${product.category}`} />
            <Carousel label="Related Products" className="mt-5">
              {related.map((p) => <ProductCard key={p.id} product={p} className="w-[calc((100%-16px)/2)] shrink-0 snap-start sm:w-[calc((100%-32px)/3)] lg:w-[calc((100%-80px)/5)]" />)}
            </Carousel>
          </section>
        )}
      </div>
    </div>
  );
}
