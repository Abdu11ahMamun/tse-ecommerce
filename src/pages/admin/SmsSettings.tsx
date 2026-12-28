import SettingsForm from '../../components/admin/SettingsForm';

export default function SmsSettings() {
  return (
    <SettingsForm
      id="sms"
      title="SMS"
      sub="Messages sent to customers." test="test SMS queued"
      defaults={{ sender: 'TSESHOP', confirmText: 'Your order {order} is confirmed.' }}
      fields={[
        { name: 'sender', label: 'Sender ID' },
        { name: 'apiKey', label: 'API key', type: 'password' },
        { name: 'confirmText', label: 'Order confirmation message', type: 'textarea' },
      ]}
    />
  );
}
