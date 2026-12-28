import SettingsForm from '../../components/admin/SettingsForm';

export default function WebsiteSettings() {
  return (
    <SettingsForm
      id="website"
      title="Website & domain"
      sub="Domain and search engine details."
      defaults={{ domain: 'example.com', metaTitle: 'TSE Shop', metaDescription: '', comingSoon: false }}
      fields={[
        { name: 'domain', label: 'Domain' },
        { name: 'metaTitle', label: 'Page title for search engines' },
        { name: 'metaDescription', label: 'Description for search engines', type: 'textarea' },
        { name: 'comingSoon', label: 'Show the coming soon page to visitors', type: 'checkbox' },
      ]}
    />
  );
}
