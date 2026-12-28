import SettingsForm from '../../components/admin/SettingsForm';

export default function FraudSettings() {
  return (
    <SettingsForm
      id="fraud"
      title="Fraud rules"
      sub="When to flag an order."
      defaults={{ minRatio: '60', maxPerDay: '3', blocked: '' }}
      fields={[
        { name: 'minRatio', label: 'Flag when delivery success is below (%)', type: 'number' },
        { name: 'maxPerDay', label: 'Orders allowed per phone per day', type: 'number' },
        { name: 'blocked', label: 'Blocked mobile numbers (one per line)', type: 'textarea' },
      ]}
    />
  );
}
