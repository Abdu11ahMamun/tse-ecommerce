import { useNavigate } from 'react-router';
import AuthCard from '../../components/admin/AuthCard';

export default function AdminForgotPassword() {
  const navigate = useNavigate();
  return <AuthCard title="Forgot password" note="Demo: no email is sent, you go straight to the next step." button="Send reset link" fields={[{ name: 'email', label: 'Email', type: 'email' }]} onDone={() => void navigate('/admin/reset-password')} />;
}
