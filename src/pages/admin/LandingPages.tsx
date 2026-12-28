import { Link } from 'react-router';
import Page from '../../components/admin/Page';
import Table from '../../components/admin/Table';
import { landingSeed, type Landing } from '../../lib/content';
import { products } from '../../lib/products';
import { useStored } from '../../lib/useStored';

export default function LandingPages() {
  const { rows, remove } = useStored<Landing>('tse-landings', landingSeed);
  return (
    <Page title="Landing pages" sub="One-product pages for campaigns." actions={<Link to="/admin/landing-pages/new" className="btn btn-primary">New landing page</Link>}>
      <Table head={['Name', 'Product', 'Status', 'Actions']} rows={rows.map((l) => ({ key: l.id, cells: [
        <b>{l.title}</b>,
        products.find((p) => String(p.id) === l.productId)?.name,
        <span className={`chip ${l.published ? 'c-active' : 'c-draft'}`}>{l.published ? 'Published' : 'Draft'}</span>,
        <span style={{ display: 'flex', gap: 12 }}>
          <Link className="link" to={`/admin/landing-pages/${l.id}/edit`}>Edit</Link>
          <Link className="link" to={`/admin/landing-pages/${l.id}/design`}>Design</Link>
          <Link className="link" to={`/landing/${l.slug}`} target="_blank">View</Link>
          <button type="button" className="bad" onClick={() => confirm('Delete this landing page?') && remove(l.id, 'landing page')}>Delete</button>
        </span>,
      ] }))} />
    </Page>
  );
}
