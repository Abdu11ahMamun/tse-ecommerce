import { Link } from 'react-router';
import AccountForm from '../../components/account/AccountForm';

export default function Account() {
  return (
    <AccountForm
      title="Sign in"
      button="Sign in"
      fields={[
        { name: 'phone', label: 'Mobile number', type: 'tel', autoComplete: 'tel' },
        { name: 'password', label: 'Password', type: 'password', autoComplete: 'current-password' },
      ]}
    >
      <p><Link to="/account/forgot-password" className="text-accent">Forgot password?</Link></p>
      <p>New here? <Link to="/account/register" className="font-semibold text-accent">Create an account</Link></p>
    </AccountForm>
  );
}
