import { useState, type FormEvent, type ReactNode } from 'react';
import { normalizePhone } from '../../lib/order';

export type Field = { name: string; label: string; type?: string; optional?: boolean; autoComplete?: string };

type Props = { title: string; subtitle?: string; fields: Field[]; button: string; children?: ReactNode; onDone: (values: Record<string, string>) => string | void };

// Shared card for sign in, register and password reset. Demo only: passwords are never stored or sent.
export default function AccountForm({ title, subtitle, fields, button, children, onDone }: Props) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState('');

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const found: Record<string, string> = {};
    for (const f of fields) {
      const value = String(data.get(f.name) ?? '').trim();
      if (!value) {
        if (!f.optional) found[f.name] = 'This field is required.';
      } else if (f.type === 'tel' && !normalizePhone(value)) found[f.name] = 'Please enter a valid mobile number.';
      else if (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(value)) found[f.name] = 'Please enter a valid email.';
      else if (f.autoComplete === 'new-password' && value.length < 8) found[f.name] = 'Use at least 8 characters.';
    }
    setErrors(found);
    setDone(Object.keys(found).length ? '' : (onDone(Object.fromEntries(fields.map((f) => [f.name, f.name === 'phone' ? normalizePhone(String(data.get(f.name))) : String(data.get(f.name)).trim()]))) || ''));
  }

  return (
    <div className="bg-[#f4f4f4] px-4 py-10">
      <div className="mx-auto max-w-md rounded-2xl bg-white p-6 shadow-[0_1px_4px_rgba(0,0,0,.08)]">
        <h1 className="text-center text-[22px] font-bold">{title}</h1>
        {subtitle && <p className="mt-1 text-center text-[14px] text-[#646464]">{subtitle}</p>}
        <form noValidate onSubmit={submit} onChange={() => setDone('')} className="mt-6 space-y-4">
          {fields.map((f) => (
            <div key={f.name}>
              <label htmlFor={f.name} className="mb-1 block text-[14px] font-medium">{f.label}</label>
              <input id={f.name} name={f.name} type={f.type ?? 'text'} autoComplete={f.autoComplete} aria-invalid={!!errors[f.name]} className="h-12 w-full rounded-lg border border-stone-300 px-3.5 text-[15px] focus:border-accent focus:outline-none" />
              {errors[f.name] && <p role="alert" className="mt-1 text-[13px] text-red-600">{errors[f.name]}</p>}
            </div>
          ))}
          <button type="submit" className="h-12 w-full rounded-lg bg-accent font-semibold text-white hover:bg-accent-700">{button}</button>
          {done && <p role="status" className="rounded-lg bg-amber-50 px-3 py-2 text-[14px] text-amber-800">{done}</p>}
        </form>
        <div className="mt-5 space-y-2 text-center text-[14px] text-[#646464]">{children}</div>
      </div>
    </div>
  );
}
