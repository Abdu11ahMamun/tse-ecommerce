import SettingsForm from '../../components/admin/SettingsForm';

export default function PrintingSettings() {
  return (
    <SettingsForm
      id="printing"
      title="Printing"
      sub="Invoice and label layout."
      defaults={{ paper: 'A4', footer: 'Thank you for your order.', showPhone: true }}
      fields={[
        { name: 'paper', label: 'Invoice paper', type: 'select', options: ['A4', 'A5', 'Thermal 80mm'] },
        { name: 'footer', label: 'Invoice footer note' },
        { name: 'showPhone', label: 'Print shop phone number', type: 'checkbox' },
      ]}
    />
  );
}
