import { useState, type FormEvent } from 'react';

export type Field = {
  name: string;
  label: string;
  type?: 'text' | 'number' | 'email' | 'tel' | 'textarea' | 'select' | 'checkbox' | 'color' | 'password';
  options?: (string | [string, string])[];
  required?: boolean;
  help?: string;
};
export type Values = Record<string, string | boolean>;

export default function RecordForm({ fields, initial = {}, button = 'Save', onSave, onCancel }: { fields: Field[]; initial?: object; button?: string; onSave: (v: Values) => string | void; onCancel?: () => void }) {
  const [error, setError] = useState('');
  const start = initial as Values;

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const values: Values = {};
    for (const f of fields) {
      if (f.type === 'checkbox') {
        values[f.name] = data.has(f.name);
        continue;
      }
      const v = String(data.get(f.name) ?? '').trim();
      if (f.required && !v) return setError(`${f.label} is required.`);
      if (v && f.type === 'number' && !(Number(v) >= 0)) return setError(`${f.label} must be 0 or more.`);
      if (v && f.type === 'email' && !/^\S+@\S+\.\S+$/.test(v)) return setError(`${f.label} is not a valid email.`);
      values[f.name] = v;
    }
    setError(onSave(values) || '');
  }

  return (
    <form noValidate onSubmit={submit} onChange={() => setError('')} style={{ display: 'grid', gap: 14 }}>
      {fields.map((f) => {
        const value = String(start[f.name] ?? '');
        if (f.type === 'checkbox') {
          return <label key={f.name} style={{ display: 'flex', gap: 8, alignItems: 'center' }}><input type="checkbox" className="cb" name={f.name} defaultChecked={Boolean(start[f.name])} /> {f.label}</label>;
        }
        return (
          <label key={f.name} className="field">
            <span style={{ fontSize: 13, fontWeight: 500 }}>{f.label}</span>
            {f.type === 'textarea' ? (
              <textarea name={f.name} className="input" rows={5} defaultValue={value} />
            ) : f.type === 'select' ? (
              <select name={f.name} className="input" defaultValue={value}>
                {f.options!.map((o) => (Array.isArray(o) ? <option key={o[0]} value={o[0]}>{o[1]}</option> : <option key={o}>{o}</option>))}
              </select>
            ) : (
              <input name={f.name} className="input" type={f.type === 'number' ? 'text' : (f.type ?? 'text')} inputMode={f.type === 'number' ? 'numeric' : undefined} autoComplete={f.type === 'password' ? 'off' : undefined} defaultValue={value || (f.type === 'color' ? '#0d5652' : '')} />
            )}
            {f.help && <span className="help">{f.help}</span>}
          </label>
        );
      })}
      {error && <p role="alert" className="err">{error}</p>}
      <div style={{ display: 'flex', gap: 10 }}>
        <button type="submit" className="btn btn-primary">{button}</button>
        {onCancel && <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
