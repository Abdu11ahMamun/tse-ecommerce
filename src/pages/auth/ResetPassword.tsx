import { useNavigate } from 'react-router';
import AuthCard from '../../components/admin/AuthCard';

export default function ResetPassword() {
  const navigate = useNavigate();
  return (
    <AuthCard title="Set a new password" note="Demo: the password is not saved." button="Save password"
      fields={[{ name: 'password', label: 'New password', type: 'password', min: 8 }, { name: 'confirm', label: 'Repeat password', type: 'password', min: 8 }]}
      onDone={(v) => (v.password !== v.confirm ? 'The passwords do not match.' : void navigate('/admin/login'))} />
  );
}
