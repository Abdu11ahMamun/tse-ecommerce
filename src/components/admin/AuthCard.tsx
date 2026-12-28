import { useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router';
import { shop } from '../../lib/mock';

export type AuthField = { name: string; label: string; type: string; min?: number };
type Props = { title: string; note: string; fields: AuthField[]; button: string; onDone: (v: Record<string, string>) => string | void; children?: ReactNode };

export default function AuthCard({ title, note, fields, button, onDone, children }: Props) {
  const [message, setMessage] = useState('');
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const values: Record<string, string> = {};
    for (const f of fields) {
      const v = String(data.get(f.name) ?? '').trim();
      if (!v) return setMessage(`${f.label} is required.`);
      if (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(v)) return setMessage('Enter a valid email.');
      if (f.min && v.length < f.min) return setMessage(`${f.label} needs at least ${f.min} characters.`);
      values[f.name] = v;
    }
    setMessage(onDone(values) || '');
  }
  return (
    <main className="grid min-h-dvh place-items-center bg-[#f1f3f8] px-4 py-8 text-[#02061d]">
      <div className="w-full max-w-sm rounded-xl border border-stone-200 bg-white p-6">
        <p className="text-sm font-semibold text-accent">{shop.name} admin</p>
        <h1 className="mt-1 text-2xl font-bold">{title}</h1>
        <p className="mt-1 text-sm text-stone-500">{note}</p>
        <form noValidate onSubmit={submit} className="mt-5 space-y-4">
          {fields.map((f) => (
            <label key={f.name} className="block text-sm font-medium">{f.label}<input name={f.name} type={f.type} className="mt-1 h-11 w-full rounded-md border border-stone-300 px-3" /></label>
          ))}
          {message && <p role="alert" className="text-sm text-red-600">{message}</p>}
          <button type="submit" className="h-11 w-full rounded-md bg-accent font-semibold text-white">{button}</button>
        </form>
        <div className="mt-4 text-center text-sm">{children ?? <Link to="/admin/login" className="text-accent">Back to sign in</Link>}</div>
      </div>
    </main>
  );
}
