import { useState } from 'react';
import Page from '../../components/admin/Page';
import RecordForm from '../../components/admin/RecordForm';
import { getAdmin, setAdmin } from '../../lib/auth';
import { loadObject, saveObject } from '../../lib/storage';

export default function Profile() {
  const [message, setMessage] = useState('');
  const admin = getAdmin();
  return (
    <Page title="My profile">
      <section className="card" style={{ padding: 20, maxWidth: 520 }}>
        <RecordForm
          initial={{ ...admin, twoFactor: loadObject('tse-admin-2fa', { on: false }).on }}
          fields={[
            { name: 'name', label: 'Name', required: true },
            { name: 'email', label: 'Email', type: 'email', required: true },
            { name: 'password', label: 'New password', type: 'password', help: 'Demo: not saved.' },
            { name: 'twoFactor', label: 'Ask for a code when signing in', type: 'checkbox' },
          ]}
          onSave={(v) => {
            if (v.password && String(v.password).length < 8) return 'Use at least 8 characters.';
            setAdmin({ name: String(v.name), email: String(v.email) });
            saveObject('tse-admin-2fa', { on: v.twoFactor });
            setMessage('Saved.');
          }}
        />
        <p role="status" className="good" style={{ marginTop: 10 }}>{message}</p>
      </section>
    </Page>
  );
}
