import { Check, MapPinned, ShieldCheck, Smartphone } from 'lucide-react';

const principles = [
  {
    icon: MapPinned,
    title: 'East Africa-first',
    description: 'The product direction starts with regional trade realities instead of importing assumptions from elsewhere.',
  },
  {
    icon: Smartphone,
    title: 'Practical on mobile',
    description: 'Core workflows are designed for the devices and working conditions teams already rely on every day.',
  },
  {
    icon: ShieldCheck,
    title: 'Trust through traceability',
    description: 'Clear records, status ownership and visible hand-offs help businesses operate with greater confidence.',
  },
];

const mvpFoundation = [
  'A clear ordering workflow',
  'Structured customer and product records',
  'Shared operational status',
  'A foundation for measurable improvement',
];

const validatedNext = [
  'External payment integrations',
  'Logistics partner connections',
  'Advanced operational intelligence',
  'Market-specific localisation',
];

export const PrinciplesSection = () => (
  <section id="principles" className="section-shell bg-slate-950 text-white">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <p className="section-kicker text-orange-300">Product principles</p>
          <h2 className="mt-5 max-w-3xl text-4xl font-extrabold leading-tight tracking-[-0.035em] text-white sm:text-5xl">
            Built for the realities of growing wholesale networks.
          </h2>
        </div>
        <p className="max-w-xl text-lg leading-8 text-slate-300 lg:justify-self-end">
          Professional software earns trust by being useful, clear and honest about its maturity. These principles guide the MVP and what comes next.
        </p>
      </div>

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {principles.map((principle) => (
          <article key={principle.title} className="rounded-3xl border border-white/10 bg-white/[0.055] p-7 backdrop-blur sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white">
              <principle.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-7 text-xl font-extrabold tracking-tight">{principle.title}</h3>
            <p className="mt-3 leading-7 text-slate-400">{principle.description}</p>
          </article>
        ))}
      </div>

      <div className="mt-12 grid overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] lg:grid-cols-2">
        <div className="border-b border-white/10 p-7 sm:p-9 lg:border-b-0 lg:border-r">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-orange-300">MVP foundation</p>
          <ul className="mt-6 grid gap-4">
            {mvpFoundation.map((item) => (
              <li key={item} className="flex items-center gap-3 text-slate-200">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                  <Check className="h-3.5 w-3.5" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="p-7 sm:p-9">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Validated after the core</p>
          <ul className="mt-6 grid gap-4">
            {validatedNext.map((item) => (
              <li key={item} className="flex items-center gap-3 text-slate-300">
                <span className="h-2 w-2 shrink-0 rounded-full bg-orange-400" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);
