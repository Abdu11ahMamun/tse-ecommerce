import { Link } from 'react-router';
import AccountForm from '../../components/account/AccountForm';

export default function ForgotPassword() {
  return (
    <AccountForm title="Forgot password?" subtitle="Enter your mobile number to get a reset code." button="Send code" onDone={() => 'Demo: no message is sent. Go back and sign in with any password.'} fields={[{ name: 'phone', label: 'Mobile number', type: 'tel', autoComplete: 'tel' }]}>
      <p><Link to="/account" className="font-semibold text-accent">Back to sign in</Link></p>
    </AccountForm>
  );
}
