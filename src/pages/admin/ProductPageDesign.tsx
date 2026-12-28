import { useNavigate, useParams } from 'react-router';
import Page from '../../components/admin/Page';
import RecordForm from '../../components/admin/RecordForm';
import { stockOf } from '../../lib/adminData';
import { products, saveProduct } from '../../lib/products';
import { logAction } from '../../lib/storage';

export default function ProductPageDesign() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => String(p.id) === productId);
  if (!product) return <p>Product not found.</p>;
  return (
    <Page title={`Page design: ${product.name}`} back={['Products', '/admin/products']}>
      <section className="card" style={{ padding: 20, maxWidth: 640 }}>
        <RecordForm
          initial={{ image: product.image ?? '', highlights: product.highlights ?? '', description: product.description ?? '' }}
          fields={[
            { name: 'image', label: 'Main photo address (https)' },
            { name: 'highlights', label: 'Highlights (one per line)', type: 'textarea' },
            { name: 'description', label: 'Description', type: 'textarea' },
          ]}
          onSave={(v) => {
            const image = String(v.image);
            const images = image ? [image, ...(product.images ?? []).filter((i) => i !== image && i !== product.image)] : undefined;
            saveProduct({ ...product, stock: stockOf(product.id), image: image || undefined, images, highlights: String(v.highlights), description: String(v.description) || undefined });
            logAction(`Changed the page of ${product.name}`);
            navigate(`/products/${product.slug}`);
          }}
        />
      </section>
    </Page>
  );
}
