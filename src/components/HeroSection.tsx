import { useState } from 'react';
import { ArrowRight, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';

const stages = [
  ['Enquiry', 'Only your rep has the order', 'A shop orders six cartons by WhatsApp. Your rep is away and the warehouse has no record of the request.', 'Record the shop and its order in MPANGO.'],
  ['Record', 'Your team can find order 0142', 'Sales enters the shop contact, six cartons and payment on delivery. The shop confirms the details.', 'Match the warehouse request to order 0142.'],
  ['Dispatch', 'Six cartons checked against 0142', 'The warehouse checks the shop and quantity before releasing stock. Sales records dispatch. Payment is still due.', 'Check the collection against the order.'],
  ['Handover', 'A new rep can pick up the account', 'The office confirms payment and marks 0142 paid. The next rep can see the shop contact, last purchase and terms.', 'Use that history to follow up with the shop.'],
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
            For East African wholesalers
          </div>

          <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl xl:text-7xl">
            Your rep got the order.
            <span className="mt-2 block text-gradient">Did your business?</span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
            When orders stay on a sales rep’s phone, you can lose both the sale and the customer. With MPANGO, keep the shop contact, order and payment history together so another rep can take over.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button asChild size="lg" className="h-[52px] rounded-full px-7 text-base font-bold shadow-brand">
              <a href="#example">
                Try the handover demo
                <ArrowRight className="h-5 w-5" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-[52px] rounded-full border-white/20 bg-white/5 px-7 text-base font-bold text-white hover:bg-white/10 hover:text-white">
              <a href="#calculator">Check your workload</a>
            </Button>
          </div>

        </div>
        <section id="example" aria-label="Interactive sample order" className="scroll-mt-24 rounded-3xl bg-white p-5 text-slate-950 shadow-2xl sm:p-8">
          <div className="flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-widest text-slate-600">
            <span>Illustrative demo</span>
            <Package aria-hidden="true" className="text-orange-600" />
          </div>
          <h2 className="mt-4 text-2xl font-bold">A shop orders by WhatsApp</h2>
          <p className="mt-1 text-sm text-slate-600">6 cartons · Payment on delivery</p>
          <svg viewBox="0 0 480 112" aria-hidden="true" className="mt-4 w-full rounded-xl bg-orange-100">
            <circle cx="373" cy="47" r="36" fill="#ffb563"/>
            <path fill="#fed7aa" d="M0 66L60 40l86 26 105-32 90 37 82-27 57 19V112H0Z"/>
            <path fill="#334155" d="M18 99V40l80-26 80 26v59Z"/>
            <path stroke="#101827" strokeWidth="7" fill="none" d="M9 42L98 12l89 30"/>
            <path fill="#0f172a" d="M44 46h108v53H44z"/>
            {[0,1,2,3,4,5].map(i => (
              <g key={i} transform={`translate(${55+i%3*31},${53+Math.floor(i/3)*23})`}>
                <rect width="29" height="21" fill="#f59e54"/><path fill="#ffedd5" d="M11 0h7v8h-7z"/>
              </g>
            ))}
            <path stroke="#64748b" strokeWidth="3" d="M0 100H480"/>
            <g fill="#f97316"><rect x="230" y="25" width="124" height="65" rx="4"/><path d="M359 44h39l23 26v20h-62Z"/></g>
            <path fill="#17233b" d="M366 50h28l15 18h-43ZM227 87h198v6H227z"/>
            <text x="252" y="62" fill="#101827" fontSize="17" fontWeight="900">MPANGO</text>
            {[260,389].map(x => <g key={x}><circle cx={x} cy="91" r="11" fill="#101827"/><circle cx={x} cy="91" r="5" fill="white"/></g>)}
          </svg>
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
            {step === stages.length - 1 ? 'Restart example' : ['Record the order', 'Check dispatch', 'Hand over the account'][step]}
            <ArrowRight aria-hidden="true" size={18} />
          </button>
        </section>
      </div>
    </section>
  );
};
