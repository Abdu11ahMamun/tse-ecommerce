import SettingsForm from '../../components/admin/SettingsForm';

export default function AiSettings() {
  return (
    <SettingsForm
      id="ai"
      title="AI assistant"
      sub="Help with product descriptions and replies."
      defaults={{ enabled: false, tone: 'Friendly' }}
      fields={[
        { name: 'enabled', label: 'Turn the assistant on', type: 'checkbox' },
        { name: 'tone', label: 'Writing tone', type: 'select', options: ['Friendly', 'Formal', 'Short'] },
        { name: 'apiKey', label: 'API key', type: 'password' },
      ]}
    />
  );
}
