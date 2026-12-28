import SettingsForm from '../../components/admin/SettingsForm';

export default function EmailSettings() {
  return (
    <SettingsForm
      id="email"
      title="Email"
      sub="Outgoing email." test="test email queued"
      defaults={{ host: '', port: '587', from: 'hello@example.com' }}
      fields={[
        { name: 'host', label: 'SMTP host' },
        { name: 'port', label: 'Port', type: 'number' },
        { name: 'from', label: 'From address', type: 'email' },
        { name: 'password', label: 'SMTP password', type: 'password' },
      ]}
    />
  );
}
