import { useNavigate, useParams } from 'react-router';
import Page from '../../components/admin/Page';
import RecordForm from '../../components/admin/RecordForm';
import { pageSeed, type ContentPageData } from '../../lib/content';
import { slugify } from '../../lib/storage';
import { useStored } from '../../lib/useStored';

export default function ContentPageEdit() {
  const { pageId } = useParams();
  const navigate = useNavigate();
  const { rows, save } = useStored<ContentPageData>('tse-pages', pageSeed);
  const page = rows.find((p) => String(p.id) === pageId);
  if (pageId && !page) return <p>Page not found.</p>;
  return (
    <Page title={page ? 'Edit page' : 'New page'} back={['Pages', '/admin/content/pages']}>
      <section className="card" style={{ padding: 20, maxWidth: 760 }}>
        <RecordForm
          initial={page ?? { published: true }}
          fields={[
            { name: 'title', label: 'Title', required: true },
            { name: 'slug', label: 'Address', help: 'Leave empty to make it from the title.' },
            { name: 'body', label: 'Text', type: 'textarea', help: 'A blank line separates sections. Start a line with # for a heading.' },
            { name: 'published', label: 'Published', type: 'checkbox' },
          ]}
          onSave={(v) => {
            const slug = slugify(String(v.slug || v.title));
            if (!slug) return 'Enter an address using English letters or numbers.';
            if (rows.some((p) => p.slug === slug && p.id !== page?.id)) return 'Another page already uses this address.';
            save({ ...(page ?? { id: 0 }), ...v, slug } as ContentPageData, 'page');
            navigate('/admin/content/pages');
          }}
        />
      </section>
    </Page>
  );
}
