import SettingsForm from '../../components/admin/SettingsForm';

export default function CustomerSignInSettings() {
  return (
    <SettingsForm
      id="customer-sign-in"
      title="Customer sign-in"
      sub="How customers sign in."
      defaults={{ method: 'Mobile and password', guest: true }}
      fields={[
        { name: 'method', label: 'Sign-in method', type: 'select', options: ['Mobile and password', 'Mobile OTP'] },
        { name: 'guest', label: 'Allow checkout without an account', type: 'checkbox' },
      ]}
    />
  );
}
