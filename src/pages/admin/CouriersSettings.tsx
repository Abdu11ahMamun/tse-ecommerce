import SettingsForm from '../../components/admin/SettingsForm';

export default function CouriersSettings() {
  return (
    <SettingsForm
      id="couriers"
      title="Couriers"
      sub="Courier accounts for booking parcels."
      defaults={{ courier: 'Manual', clientId: '' }}
      fields={[
        { name: 'courier', label: 'Default courier', type: 'select', options: ['Steadfast', 'Pathao', 'RedX', 'Manual'] },
        { name: 'clientId', label: 'Client ID' },
        { name: 'apiKey', label: 'API key', type: 'password' },
      ]}
    />
  );
}
