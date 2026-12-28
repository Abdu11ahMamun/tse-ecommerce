import SettingsForm from '../../components/admin/SettingsForm';

export default function TrackingSettings() {
  return (
    <SettingsForm
      id="tracking"
      title="Tracking & pixels"
      sub="Analytics IDs."
      defaults={{}}
      fields={[
        { name: 'gtm', label: 'Google Tag Manager ID' },
        { name: 'ga', label: 'Google Analytics ID' },
        { name: 'pixel', label: 'Meta Pixel ID' },
      ]}
    />
  );
}
