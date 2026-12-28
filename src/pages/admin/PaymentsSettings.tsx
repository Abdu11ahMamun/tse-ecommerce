import SettingsForm from '../../components/admin/SettingsForm';

export default function PaymentsSettings() {
  return (
    <SettingsForm
      id="payments"
      title="Payments"
      sub="Cash on delivery is always on."
      defaults={{ online: true, merchant: '' }}
      fields={[
        { name: 'online', label: 'Offer online payment (demo) at checkout', type: 'checkbox' },
        { name: 'merchant', label: 'Merchant ID' },
        { name: 'secret', label: 'Gateway secret key', type: 'password' },
      ]}
    />
  );
}
