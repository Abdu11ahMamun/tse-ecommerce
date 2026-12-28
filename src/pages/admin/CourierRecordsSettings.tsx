import SettingsForm from '../../components/admin/SettingsForm';

export default function CourierRecordsSettings() {
  return (
    <SettingsForm
      id="courier-records"
      title="Courier records"
      sub="Delivery history used by the fraud check."
      defaults={{ enabled: false, username: '' }}
      fields={[
        { name: 'enabled', label: 'Check courier history for new orders', type: 'checkbox' },
        { name: 'username', label: 'Account username' },
        { name: 'token', label: 'Access token', type: 'password' },
      ]}
    />
  );
}
