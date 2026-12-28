import { Link, useParams } from 'react-router';
import ProductForm from '../../components/admin/ProductForm';
import { products } from '../../lib/products';

export default function ProductEdit() {
  const { productId } = useParams();
  const product = products.find((p) => p.id === Number(productId));
  if (!product) return <p>Product not found. <Link className="link" to="/admin/products">Back to products</Link></p>;
  return <ProductForm key={product.id} product={product} />;
}
