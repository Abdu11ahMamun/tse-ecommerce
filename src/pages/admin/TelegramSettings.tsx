import SettingsForm from '../../components/admin/SettingsForm';

export default function TelegramSettings() {
  return (
    <SettingsForm
      id="telegram"
      title="Telegram"
      sub="Order alerts for your team." test="test alert queued"
      defaults={{ chatId: '', newOrder: true }}
      fields={[
        { name: 'chatId', label: 'Chat ID' },
        { name: 'botToken', label: 'Bot token', type: 'password' },
        { name: 'newOrder', label: 'Alert on new orders', type: 'checkbox' },
      ]}
    />
  );
}
