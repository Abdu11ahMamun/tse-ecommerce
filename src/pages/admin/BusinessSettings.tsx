import SettingsForm from '../../components/admin/SettingsForm';
import { shop } from '../../lib/mock';

export default function BusinessSettings() {
  return (
    <SettingsForm
      id="business"
      title="Business"
      sub="Shown in the shop header, footer and invoices. Reload to see changes."
      defaults={{ ...shop }}
      fields={[
        { name: 'name', label: 'Shop name', required: true },
        { name: 'tagline', label: 'Tagline' },
        { name: 'phone', label: 'Phone' },
        { name: 'email', label: 'Email', type: 'email' },
        { name: 'address', label: 'Address', type: 'textarea' },
      ]}
    />
  );
}
