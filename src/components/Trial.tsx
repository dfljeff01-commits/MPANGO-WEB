import { useState, type FormEvent } from 'react';

export function Trial() {
  const [state, setState] = useState('ready');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const name = String(values.get('name')).trim();
    const raw = String(values.get('contact')).trim();
    const contact = raw.includes('@') ? raw : raw.replace(/[ ()-]/g, '');
    if (!name || !/^(?:[^\s@]+@[^\s@]+\.[^\s@]+|\+?\d{7,15})$/.test(contact)) {
      setState('invalid');
      return;
    }
    setState('saving');
    try {
      const response = await fetch('/api/trial', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, contact }), signal: AbortSignal.timeout(12000),
      });
      if (response.status !== 201 || !(await response.json()).saved) throw Error();
      setState('saved');
    } catch { setState('error'); }
  }
  return (
    <section id="trial" className="scroll-mt-20 rounded-[28px] bg-white p-6 shadow-[0_15px_70px_#56260012] sm:p-9">
      {state === 'saved' ? (
        <div role="status">
          <h2 className="text-2xl font-semibold">Thanks for your interest!</h2>
          <p className="mt-3">Your request is saved. Our team will contact you to help you get started.</p>
        </div>
      ) : (
        <form onSubmit={submit} className="grid gap-5">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Try MPANGO for free</h2>
            <p className="mt-2 text-zinc-600">Want to try this with one of your own customers? Leave your details and we’ll help you get started.</p>
          </div>
          <label className="font-medium">Your name
            <input name="name" required autoComplete="name" maxLength={80} className="mt-2 block w-full rounded-xl border p-3" />
          </label>
          <label className="font-medium">Phone number or email
            <input name="contact" required maxLength={120} className="mt-2 block w-full rounded-xl border p-3" />
          </label>
          {state === 'invalid' && <p role="alert">Enter your name and a valid phone number or email.</p>}
          {state === 'error' && <p role="alert">We couldn’t confirm your request. Please try again later.</p>}
          <button disabled={state === 'saving'} className="rounded-full bg-orange-700 py-4 font-semibold text-white hover:bg-orange-800">{state === 'saving' ? 'Sending…' : 'Request my free trial'}</button>
          <p className="text-sm text-zinc-600">By submitting, you agree that MPANGO may save your details and contact you about this trial.</p>
        </form>
      )}
    </section>
  );
}
