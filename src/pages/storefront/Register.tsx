import { Link, useNavigate } from 'react-router';
import AccountForm from '../../components/account/AccountForm';
import { setCustomer } from '../../lib/auth';

export default function Register() {
  const navigate = useNavigate();
  return (
    <AccountForm
      title="Create an account"
      button="Create account"
      onDone={(v) => {
        setCustomer({ name: v.name, phone: v.phone, email: v.email });
        navigate('/account');
      }}
      fields={[
        { name: 'name', label: 'Your name', autoComplete: 'name' },
        { name: 'phone', label: 'Mobile number', type: 'tel', autoComplete: 'tel' },
        { name: 'email', label: 'Email (optional)', type: 'email', autoComplete: 'email', optional: true },
        { name: 'password', label: 'Password', type: 'password', autoComplete: 'new-password' },
      ]}
    >
      <p>Already have an account? <Link to="/account" className="font-semibold text-accent">Sign in</Link></p>
    </AccountForm>
  );
}
