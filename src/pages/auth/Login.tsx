import { Link, useNavigate } from 'react-router';
import AuthCard from '../../components/admin/AuthCard';
import { setAdmin } from '../../lib/auth';
import { loadObject, logAction } from '../../lib/storage';

export default function Login() {
  const navigate = useNavigate();
  return (
    <AuthCard
      title="Sign in"
      note="Demo: any email and a password of 6 or more characters."
      button="Sign in"
      fields={[{ name: 'email', label: 'Email', type: 'email' }, { name: 'password', label: 'Password', type: 'password', min: 6 }]}
      onDone={({ email }) => {
        const admin = { name: email.split('@')[0], email };
        if (loadObject('tse-admin-2fa', { on: false }).on) return void navigate('/admin/two-factor-challenge', { state: admin });
        setAdmin(admin);
        logAction(`${email} signed in`);
        navigate('/admin');
      }}
    >
      <Link to="/admin/forgot-password" className="text-accent">Forgot password?</Link>
    </AuthCard>
  );
}
