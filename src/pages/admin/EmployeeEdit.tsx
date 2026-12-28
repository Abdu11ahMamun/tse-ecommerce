import { useNavigate, useParams } from 'react-router';
import Page from '../../components/admin/Page';
import RecordForm from '../../components/admin/RecordForm';
import { employeeSeed, roleSeed, type Employee, type Role } from '../../lib/team';
import { useStored } from '../../lib/useStored';

export default function EmployeeEdit() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const { rows, save } = useStored<Employee>('tse-employees', employeeSeed);
  const { rows: roles } = useStored<Role>('tse-roles', roleSeed);
  const employee = rows.find((e) => String(e.id) === userId);
  if (userId && !employee) return <p>Employee not found.</p>;
  return (
    <Page title={employee ? 'Edit employee' : 'New employee'} sub={employee ? undefined : 'Demo: no invitation is sent.'} back={['Employees', '/admin/employees']}>
      <section className="card" style={{ padding: 20, maxWidth: 520 }}>
        <RecordForm
          initial={employee ?? { active: true, role: roles[0]?.name }}
          fields={[
            { name: 'name', label: 'Name', required: true },
            { name: 'email', label: 'Email', type: 'email', required: true },
            { name: 'phone', label: 'Phone', type: 'tel' },
            { name: 'role', label: 'Role', type: 'select', options: roles.map((r) => r.name) },
            { name: 'active', label: 'Can sign in', type: 'checkbox' },
          ]}
          onSave={(v) => {
            if (rows.some((e) => e.email === v.email && e.id !== employee?.id)) return 'This email is already used.';
            save({ ...(employee ?? { id: 0 }), ...v } as Employee, 'employee');
            navigate('/admin/employees');
          }}
        />
      </section>
    </Page>
  );
}
