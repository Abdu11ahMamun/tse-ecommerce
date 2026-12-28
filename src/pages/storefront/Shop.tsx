import { useSearchParams } from 'react-router';
import ProductListing from '../../components/listing/ProductListing';
import { products } from '../../lib/products';

export default function Shop() {
  const offers = useSearchParams()[0].get('offers') === '1';
  return (
    <ProductListing
      key={offers ? 'offers' : 'all'}
      title={offers ? 'Offer Zone' : 'All products'}
      items={offers ? products.filter((p) => p.compareAt) : products}
    />
  );
}
