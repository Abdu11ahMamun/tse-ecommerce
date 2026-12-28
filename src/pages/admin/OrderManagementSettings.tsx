import SettingsForm from '../../components/admin/SettingsForm';

export default function OrderManagementSettings() {
  return (
    <SettingsForm
      id="order-management"
      title="Order management"
      sub="How new orders are handled."
      defaults={{ prefix: 'TSE-', autoConfirm: false, cancelAfter: '7' }}
      fields={[
        { name: 'prefix', label: 'Order number prefix' },
        { name: 'autoConfirm', label: 'Confirm orders automatically', type: 'checkbox' },
        { name: 'cancelAfter', label: 'Cancel unconfirmed orders after (days)', type: 'number' },
      ]}
    />
  );
}
