import type { ReactNode } from 'react';
import { Link } from 'react-router';

export default function Page({ title, sub, back, actions, children }: { title: string; sub?: string; back?: [string, string]; actions?: ReactNode; children: ReactNode }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {back && <Link className="link" to={back[1]}>← {back[0]}</Link>}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <h1 className="h1">{title}</h1>
          {sub && <p className="sub">{sub}</p>}
        </div>
        {actions && <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>{actions}</div>}
      </div>
      {children}
    </div>
  );
}
