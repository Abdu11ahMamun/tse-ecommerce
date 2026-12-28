import Page from '../../components/admin/Page';
import Table from '../../components/admin/Table';
import { when } from '../../lib/adminData';
import { loadList, type AuditEntry } from '../../lib/storage';

export default function AuditLog() {
  const entries = loadList<AuditEntry>('tse-audit', () => []);
  return (
    <Page title="Audit log" sub="Changes made in this browser, newest first.">
      <Table head={['When', 'What happened']} empty="No changes recorded yet." rows={entries.map((e, i) => ({ key: i, cells: [when(e.at), e.action] }))} />
    </Page>
  );
}
