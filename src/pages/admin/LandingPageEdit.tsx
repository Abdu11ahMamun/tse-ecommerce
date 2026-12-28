import { useNavigate, useParams } from 'react-router';
import Page from '../../components/admin/Page';
import RecordForm from '../../components/admin/RecordForm';
import { landingSeed, type Landing } from '../../lib/content';
import { products } from '../../lib/products';
import { slugify } from '../../lib/storage';
import { useStored } from '../../lib/useStored';

export default function LandingPageEdit() {
  const { pageId } = useParams();
  const navigate = useNavigate();
  const { rows, save } = useStored<Landing>('tse-landings', landingSeed);
  const page = rows.find((p) => String(p.id) === pageId);
  if (pageId && !page) return <p>Landing page not found.</p>;
  const blank = { productId: '1', button: 'Order now', color: '#0d5652', points: '', showPoints: true, showReviews: true, published: true };
  return (
    <Page title={page ? 'Edit landing page' : 'New landing page'} back={['Landing pages', '/admin/landing-pages']}>
      <section className="card" style={{ padding: 20, maxWidth: 760 }}>
        <RecordForm
          initial={page ?? blank}
          fields={[
            { name: 'title', label: 'Name', required: true },
            { name: 'productId', label: 'Product', type: 'select', options: products.map((p): [string, string] => [String(p.id), p.name]) },
            { name: 'headline', label: 'Headline', required: true },
            { name: 'subheadline', label: 'Sub headline' },
            { name: 'points', label: 'Selling points (one per line)', type: 'textarea' },
            { name: 'button', label: 'Button text', required: true },
            { name: 'published', label: 'Published', type: 'checkbox' },
          ]}
          onSave={(v) => {
            let slug = page?.slug || slugify(String(v.title)) || 'offer';
            if (rows.some((p) => p.slug === slug && p.id !== page?.id)) slug = `${slug}-${Date.now() % 10000}`;
            save({ ...(page ?? { ...blank, id: 0 }), ...v, slug } as Landing, 'landing page');
            navigate('/admin/landing-pages');
          }}
        />
      </section>
    </Page>
  );
}
