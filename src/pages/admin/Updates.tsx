import { useState } from 'react';
import Page from '../../components/admin/Page';

export default function Updates() {
  const [message, setMessage] = useState('');
  return (
    <Page title="Updates">
      <section className="card" style={{ padding: 20, maxWidth: 560 }}>
        <p className="v">Version 0.1.0 (demo)</p>
        <ul style={{ margin: '8px 0 14px', paddingLeft: 18, listStyle: 'disc' }}>
          <li>Storefront screens</li>
          <li>Admin screens with sample data</li>
        </ul>
        <button type="button" className="btn btn-primary" onClick={() => setMessage('This is the latest version (demo check).')}>Check for updates</button>
        <p role="status" style={{ marginTop: 10 }}>{message}</p>
      </section>
    </Page>
  );
}
