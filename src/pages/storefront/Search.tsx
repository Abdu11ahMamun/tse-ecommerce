import { Link, useSearchParams } from 'react-router';
import ProductCard from '../../components/product/ProductCard';
import SearchForm from '../../components/storefront/SearchForm';
import { searchProducts } from '../../lib/products';

export default function Search() {
  const q = (useSearchParams()[0].get('q') ?? '').trim().slice(0, 100);
  const found = searchProducts(q);
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <SearchForm key={q} initial={q} className="mx-auto mb-8 max-w-xl" />
      {q === '' ? (
        <p className="text-center text-stone-500">Type a product name to search.</p>
      ) : found.length === 0 ? (
        <div className="py-12 text-center">
          <p className="text-lg font-semibold">No products found for “{q}”.</p>
          <p className="mt-2 text-stone-500">Try a shorter word, or browse all products.</p>
          <Link to="/shop" className="mt-6 inline-flex rounded-md bg-accent px-6 py-3 font-semibold text-white">All products</Link>
        </div>
      ) : (
        <>
          <h1 className="mb-5 text-xl font-bold">{found.length} {found.length === 1 ? 'result' : 'results'} for “{q}”</h1>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {found.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </>
      )}
    </div>
  );
}
