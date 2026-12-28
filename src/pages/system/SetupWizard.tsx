import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { shop } from '../../lib/mock';
import { loadObject, saveObject } from '../../lib/storage';

const steps = [
  { title: 'Your shop', key: 'tse-settings-business', fields: [['name', 'Shop name', shop.name], ['phone', 'Phone', shop.phone], ['email', 'Email', shop.email], ['address', 'Address', shop.address]] },
  { title: 'Delivery charges (৳)', key: 'tse-settings-delivery', fields: [['dhaka', 'Inside Dhaka', '70'], ['suburbs', 'Dhaka suburbs', '100'], ['outside', 'Outside Dhaka', '130']] },
];

export default function SetupWizard() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const current = steps[step];
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    saveObject(current.key, { ...loadObject(current.key, {}), ...Object.fromEntries(new FormData(e.currentTarget)) });
    if (step < steps.length - 1) return setStep(step + 1);
    navigate('/admin/login');
  }
  return (
    <main className="grid min-h-dvh place-items-center bg-[#f4f4f4] px-4 py-8">
      <form key={step} onSubmit={submit} className="w-full max-w-md space-y-4 rounded-2xl bg-white p-6 shadow">
        <p className="text-sm text-stone-500">Set up your shop · step {step + 1} of {steps.length}</p>
        <h1 className="text-xl font-bold">{current.title}</h1>
        {current.fields.map(([name, label, value]) => (
          <label key={name} className="block text-sm font-medium">{label}<input name={name} required defaultValue={value} className="mt-1 h-11 w-full rounded-md border border-stone-300 px-3" /></label>
        ))}
        <div className="flex gap-3">
          {step > 0 && <button type="button" onClick={() => setStep(step - 1)} className="h-11 flex-1 rounded-md border border-stone-300 font-semibold">Back</button>}
          <button type="submit" className="h-11 flex-1 rounded-md bg-accent font-semibold text-white">{step === steps.length - 1 ? 'Finish' : 'Next'}</button>
        </div>
      </form>
    </main>
  );
}
