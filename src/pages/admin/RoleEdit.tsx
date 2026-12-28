import { useNavigate, useParams } from 'react-router';
import Page from '../../components/admin/Page';
import RecordForm from '../../components/admin/RecordForm';
import { areas, roleSeed, type Role } from '../../lib/team';
import { useStored } from '../../lib/useStored';

export default function RoleEdit() {
  const { roleId } = useParams();
  const navigate = useNavigate();
  const { rows, save } = useStored<Role>('tse-roles', roleSeed);
  const role = rows.find((r) => String(r.id) === roleId);
  if (roleId !== 'new' && !role) return <p>Role not found.</p>;
  return (
    <Page title={role ? `Role: ${role.name}` : 'New role'} back={['Roles', '/admin/roles']}>
      <section className="card" style={{ padding: 20, maxWidth: 520 }}>
        <RecordForm
          initial={{ name: role?.name ?? '', ...Object.fromEntries((role?.permissions ?? []).map((p) => [p, true])) }}
          fields={[{ name: 'name', label: 'Role name', required: true }, ...areas.map((a) => ({ name: a, label: a, type: 'checkbox' as const }))]}
          onSave={(v) => {
            save({ id: role?.id ?? 0, name: String(v.name), permissions: areas.filter((a) => v[a]) }, 'role');
            navigate('/admin/roles');
          }}
        />
      </section>
    </Page>
  );
}
