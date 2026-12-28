import SettingsForm from '../../components/admin/SettingsForm';

export default function StorefrontSettings() {
  return (
    <SettingsForm
      id="storefront"
      title="Storefront"
      sub="What shoppers see."
      defaults={{ announcement: '', showReviews: true }}
      fields={[
        { name: 'announcement', label: 'Announcement bar text', help: 'Leave empty to hide the bar.' },
        { name: 'showReviews', label: 'Show customer reviews on the home page', type: 'checkbox' },
      ]}
    />
  );
}
