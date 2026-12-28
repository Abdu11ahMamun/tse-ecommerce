import { useLocation, useNavigate } from 'react-router';
import AuthCard from '../../components/admin/AuthCard';
import { setAdmin, type Admin } from '../../lib/auth';

export default function TwoFactor() {
  const navigate = useNavigate();
  const admin = (useLocation().state as Admin | null) ?? null;
  return (
    <AuthCard title="Two-step check" note="Demo: any 6 digits." button="Verify" fields={[{ name: 'code', label: 'Code', type: 'text', min: 6 }]}
      onDone={({ code }) => {
        if (!/^\d{6}$/.test(code)) return 'Enter the 6 digit code.';
        if (!admin) return void navigate('/admin/login');
        setAdmin(admin);
        navigate('/admin');
      }} />
  );
}
