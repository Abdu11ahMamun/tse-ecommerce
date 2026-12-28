import { Link, useNavigate } from 'react-router';
import Page from '../../components/admin/Page';
import Table from '../../components/admin/Table';
import { roleSeed, type Role } from '../../lib/team';
import { useStored } from '../../lib/useStored';

export default function Roles() {
  const navigate = useNavigate();
  const { rows, remove } = useStored<Role>('tse-roles', roleSeed);
  return (
    <Page title="Roles & permissions" actions={<button type="button" className="btn btn-primary" onClick={() => navigate('/admin/roles/new')}>Add role</button>}>
      <Table head={['Role', 'Permissions', 'Actions']} rows={rows.map((r) => ({ key: r.id, cells: [
        <b>{r.name}</b>,
        r.permissions.join(', ') || 'None',
        <span style={{ display: 'flex', gap: 12 }}>
          <Link className="link" to={`/admin/roles/${r.id}`}>Edit</Link>
          {r.id !== 1 && <button type="button" className="bad" onClick={() => confirm('Delete this role?') && remove(r.id, 'role')}>Delete</button>}
        </span>,
      ] }))} />
    </Page>
  );
}
