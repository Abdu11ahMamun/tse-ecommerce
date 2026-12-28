import { useState } from 'react';
import { loadObject, logAction, saveObject } from '../../lib/storage';
import Page from './Page';
import RecordForm, { type Field, type Values } from './RecordForm';

type Props = { id: string; title: string; sub: string; fields: Field[]; defaults?: Values; test?: string };

// One settings screen. Passwords and API keys are never written to browser storage.
export default function SettingsForm({ id, title, sub, fields, defaults = {}, test }: Props) {
  const key = `tse-settings-${id}`;
  const [values] = useState(() => loadObject<Values>(key, defaults));
  const [message, setMessage] = useState('');
  const secrets = fields.filter((f) => f.type === 'password').map((f) => f.name);
  return (
    <Page title={title} sub={sub}>
      <section className="card" style={{ padding: 20, maxWidth: 640 }}>
        <RecordForm
          fields={fields.map((f) => (f.type === 'password' ? { ...f, help: 'Demo: not saved. It will be stored on the server later.' } : f))}
          initial={values}
          button="Save settings"
          onSave={(v) => {
            secrets.forEach((s) => delete v[s]);
            saveObject(key, v);
            logAction(`Changed ${title} settings`);
            setMessage('Saved.');
          }}
        />
        <p role="status" className="good" style={{ marginTop: 10 }}>{message}</p>
        {test && <button type="button" className="btn btn-outline" onClick={() => setMessage(`Demo: ${test} (nothing is sent).`)}>Send test</button>}
      </section>
    </Page>
  );
}
