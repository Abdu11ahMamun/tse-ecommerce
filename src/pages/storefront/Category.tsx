import { useParams } from 'react-router';
import ProductListing from '../../components/listing/ProductListing';
import { categories } from '../../lib/mock';
import { products } from '../../lib/products';
import NotFound from '../NotFound';

export default function Category() {
  const { slug } = useParams();
  const category = categories.find((c) => c.slug === slug);
  if (category) {
    return <ProductListing key={slug} title={category.name} items={products.filter((p) => p.category === slug)} children={category.children} />;
  }
  const child = categories.flatMap((c) => [...c.children]).find((c) => c.slug === slug);
  if (child) return <ProductListing key={slug} title={child.name} items={products.filter((p) => p.sub === slug)} />;
  return <NotFound />;
}
