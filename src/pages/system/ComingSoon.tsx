import { useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { shop } from '../../lib/mock';
import { normalizePhone } from '../../lib/order';

export default function ComingSoon() {
  const [message, setMessage] = useState('');
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage(normalizePhone(String(new FormData(e.currentTarget).get('phone'))) ? 'Thank you. We will let you know when we open. (Demo: nothing is sent.)' : 'Please enter a valid mobile number.');
  }
  return (
    <main className="grid min-h-dvh place-items-center bg-[#faf8f3] px-4 text-center">
      <div className="max-w-md">
        <h1 className="text-3xl font-bold">{shop.name} is coming soon</h1>
        <p className="mt-3 text-stone-600">{shop.tagline}</p>
        <form onSubmit={submit} className="mt-6 flex gap-2">
          <input name="phone" type="tel" aria-label="Mobile number" placeholder="01XXXXXXXXX" className="h-12 min-w-0 flex-1 rounded-md border border-stone-300 bg-white px-3" />
          <button type="submit" className="h-12 rounded-md bg-accent px-5 font-semibold text-white">Notify me</button>
        </form>
        {message && <p role="status" className="mt-3 text-sm">{message}</p>}
        <Link to="/" className="mt-6 inline-block text-sm underline">Preview the shop</Link>
      </div>
    </main>
  );
}
