import { useState, type ReactNode } from 'react';

export const flags = [
  { key: 'best', label: 'Best Selling' },
  { key: 'new', label: 'New Arrival' },
  { key: 'offer', label: 'Offered Items' },
];

export function FilterBox({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <section className="rounded-md bg-white px-3.5 py-4 shadow-[0_1px_4px_rgba(0,0,0,.05)]">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className={`flex w-full items-center justify-between border-b border-stone-200 pb-3 text-[13px] font-bold tracking-[0.08em] uppercase ${open ? 'mb-4' : ''}`}>
        {title}<span className="text-[18px] leading-none text-[#646464]">{open ? '−' : '+'}</span>
      </button>
      {open && children}
    </section>
  );
}

export function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-[14px] text-[#444] hover:text-accent">
      <input type="checkbox" checked={checked} onChange={onChange} className="size-4 accent-[var(--color-accent)]" /> {label}
    </label>
  );
}
