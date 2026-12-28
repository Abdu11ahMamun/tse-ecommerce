import SettingsForm from '../../components/admin/SettingsForm';

export default function PhoneSettings() {
  return (
    <SettingsForm
      id="phone"
      title="Office phone"
      sub="Numbers used for calling customers."
      defaults={{ number: '', hours: '10am – 8pm', record: false }}
      fields={[
        { name: 'number', label: 'Office number', type: 'tel' },
        { name: 'hours', label: 'Calling hours' },
        { name: 'record', label: 'Record calls', type: 'checkbox' },
      ]}
    />
  );
}
