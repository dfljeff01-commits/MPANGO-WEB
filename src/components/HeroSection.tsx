import { useState } from 'react';
import { ArrowRight, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';

const stages = [
  ['Request', '12 cartons requested', 'The retailer needs 12 cartons of cooking oil by Friday.', 'Sales checks available stock.'],
  ['Confirm', '10 cartons agreed', 'Only 10 cartons are available. The retailer accepts 10 for Friday, payable on delivery.', 'The warehouse packs 10 cartons.'],
  ['Dispatch', '10 cartons dispatched', 'The driver leaves with 10 cartons. Payment is still due on delivery.', 'The retailer checks the quantity on arrival.'],
  ['Delivery', '10 cartons received', 'The retailer confirms receipt. Sales records the payment received on delivery.', 'The retailer can reorder the remaining 2 cartons.'],
];

export const HeroSection = () => {
  const [step, setStep] = useState(0);
  const [, title, detail, action] = stages[step];
  return (
    <section id="home" className="relative overflow-hidden bg-slate-950 pb-20 pt-32 text-white sm:pb-24 sm:pt-36 lg:pb-28 lg:pt-40">
      <div className="hero-grid absolute inset-0 opacity-35" aria-hidden="true" />
      <div className="absolute -left-32 top-12 h-80 w-80 rounded-full bg-primary/20 blur-[110px]" aria-hidden="true" />
      <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-amber-300/10 blur-[120px]" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-200 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-orange-400 shadow-[0_0_16px_rgba(251,146,60,0.9)]" />
            East Africa · In development
          </div>

          <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl xl:text-7xl">
            Wholesale orders,
            <span className="mt-2 block text-gradient">from request to delivery.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
            MPANGO brings buyers, sales teams and warehouses together around one order. See what was agreed, what shipped and who needs to act next.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-[52px] rounded-full px-7 text-base font-bold shadow-brand">
              <a href="#example">
                Explore a sample order
                <ArrowRight className="h-5 w-5" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-[52px] rounded-full border-white/20 bg-white/5 px-7 text-base font-bold text-white hover:bg-white/10 hover:text-white">
              <a href="#audience">Who it&apos;s for</a>
            </Button>
          </div>

        </div>
        <section id="example" aria-label="Interactive sample order" className="scroll-mt-24 rounded-3xl bg-white p-5 text-slate-950 shadow-2xl sm:p-8">
          <div className="flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-widest text-slate-600">
            <span>Sample order · 0142</span>
            <Package aria-hidden="true" className="text-orange-600" />
          </div>
          <h2 className="mt-4 text-2xl font-bold">Cooking oil</h2>
          <p className="mt-1 text-sm text-slate-600">Requested delivery · Friday</p>
          <div role="group" aria-label="Select an order stage" className="my-6 grid grid-cols-2 gap-1 sm:grid-cols-4">
            {stages.map(([label], index) => (
              <button key={label} type="button" aria-pressed={index === step}
                onClick={() => setStep(index)}
                className="min-h-12 rounded-lg bg-slate-100 text-sm font-bold hover:bg-orange-100 aria-pressed:bg-slate-950 aria-pressed:text-white">
                {label}
              </button>
            ))}
          </div>
          <div aria-live="polite" aria-atomic="true">
            <div className="flex gap-1" aria-hidden="true">
              {stages.map(([label], index) => (
                <span key={label} className={index <= step ? 'h-1 flex-1 bg-orange-500' : 'h-1 flex-1 bg-slate-200'} />
              ))}
            </div>
            <h3 className="mt-5 text-xl font-bold">{title}</h3>
            <p className="mt-2 min-h-24 leading-6 text-slate-600">{detail}</p>
            <div className="rounded-xl bg-orange-50 p-4 text-orange-950">
              <p className="text-xs font-bold uppercase tracking-widest text-orange-800">Next action</p>
              <p className="mt-1 font-semibold">{action}</p>
            </div>
          </div>
          <button type="button" onClick={() => setStep((step + 1) % stages.length)}
            className="mt-3 flex min-h-12 items-center gap-2 font-bold text-orange-800 hover:underline">
            {step === stages.length - 1 ? 'Restart example' : 'Next stage'}
            <ArrowRight aria-hidden="true" size={18} />
          </button>
        </section>
      </div>
    </section>
  );
};
