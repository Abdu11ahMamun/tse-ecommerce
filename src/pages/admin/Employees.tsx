import { Link } from 'react-router';
import Page from '../../components/admin/Page';
import Table from '../../components/admin/Table';
import { employeeSeed, type Employee } from '../../lib/team';
import { useStored } from '../../lib/useStored';

export default function Employees() {
  const { rows, remove } = useStored<Employee>('tse-employees', employeeSeed);
  return (
    <Page title="Employees" actions={<Link to="/admin/employees/create" className="btn btn-primary">Add employee</Link>}>
      <Table head={['Name', 'Email', 'Role', 'Status', 'Actions']} rows={rows.map((e) => ({ key: e.id, cells: [
        <b>{e.name}</b>,
        e.email,
        e.role,
        <span className={`chip ${e.active ? 'c-active' : 'c-blocked'}`}>{e.active ? 'Active' : 'Disabled'}</span>,
        <span style={{ display: 'flex', gap: 12 }}>
          <Link className="link" to={`/admin/employees/${e.id}/edit`}>Edit</Link>
          <button type="button" className="bad" onClick={() => confirm('Remove this employee?') && remove(e.id, 'employee')}>Remove</button>
        </span>,
      ] }))} />
    </Page>
  );
}
