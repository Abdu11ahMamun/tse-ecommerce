import { useNavigate } from 'react-router';
import AuthCard from '../../components/admin/AuthCard';

export default function ConfirmPassword() {
  const navigate = useNavigate();
  return <AuthCard title="Confirm your password" note="Demo: any password of 6 or more characters." button="Confirm" fields={[{ name: 'password', label: 'Password', type: 'password', min: 6 }]} onDone={() => void navigate('/admin')} />;
}
