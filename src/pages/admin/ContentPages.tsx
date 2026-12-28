import { Link } from 'react-router';
import Page from '../../components/admin/Page';
import Table from '../../components/admin/Table';
import { pageSeed, type ContentPageData } from '../../lib/content';
import { useStored } from '../../lib/useStored';

export default function ContentPages() {
  const { rows, remove } = useStored<ContentPageData>('tse-pages', pageSeed);
  return (
    <Page title="Pages" sub="Help and policy pages." actions={<Link to="/admin/content/pages/new" className="btn btn-primary">New page</Link>}>
      <Table head={['Title', 'Address', 'Status', 'Actions']} rows={rows.map((p) => ({ key: p.id, cells: [
        <b>{p.title}</b>,
        `/pages/${p.slug}`,
        <span className={`chip ${p.published ? 'c-active' : 'c-draft'}`}>{p.published ? 'Published' : 'Draft'}</span>,
        <span style={{ display: 'flex', gap: 12 }}>
          <Link className="link" to={`/admin/content/pages/${p.id}/edit`}>Edit</Link>
          <Link className="link" to={`/pages/${p.slug}`}>View</Link>
          <button type="button" className="bad" onClick={() => confirm('Delete this page?') && remove(p.id, 'page')}>Delete</button>
        </span>,
      ] }))} />
    </Page>
  );
}
