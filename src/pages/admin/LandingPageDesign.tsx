import { Link, useNavigate, useParams } from 'react-router';
import Page from '../../components/admin/Page';
import RecordForm from '../../components/admin/RecordForm';
import { landingSeed, type Landing } from '../../lib/content';
import { useStored } from '../../lib/useStored';

export default function LandingPageDesign() {
  const { pageId } = useParams();
  const navigate = useNavigate();
  const { rows, save } = useStored<Landing>('tse-landings', landingSeed);
  const page = rows.find((p) => String(p.id) === pageId);
  if (!page) return <p>Landing page not found.</p>;
  return (
    <Page title={`Design: ${page.title}`} back={['Landing pages', '/admin/landing-pages']} actions={<Link to={`/landing/${page.slug}`} target="_blank" className="btn btn-ghost">Preview</Link>}>
      <section className="card" style={{ padding: 20, maxWidth: 520 }}>
        <RecordForm
          initial={page}
          fields={[
            { name: 'color', label: 'Header colour', type: 'color' },
            { name: 'showPoints', label: 'Show selling points', type: 'checkbox' },
            { name: 'showReviews', label: 'Show reviews', type: 'checkbox' },
          ]}
          onSave={(v) => {
            save({ ...page, ...v } as Landing, 'landing page design');
            navigate('/admin/landing-pages');
          }}
        />
      </section>
    </Page>
  );
}
