import SettingsForm from '../../components/admin/SettingsForm';

export default function DeliverySettings() {
  return (
    <SettingsForm
      id="delivery"
      title="Delivery & checkout"
      sub="Delivery charges in taka. Reload the shop to see changes."
      defaults={{ dhaka: '70', suburbs: '100', outside: '130' }}
      fields={[
        { name: 'dhaka', label: 'Inside Dhaka (৳)', type: 'number', required: true },
        { name: 'suburbs', label: 'Dhaka suburbs (৳)', type: 'number', required: true },
        { name: 'outside', label: 'Outside Dhaka (৳)', type: 'number', required: true },
      ]}
    />
  );
}
