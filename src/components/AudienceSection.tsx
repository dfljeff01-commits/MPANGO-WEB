import { Check, Store, UsersRound, Warehouse } from 'lucide-react';

const audiences = [
  {
    icon: Warehouse,
    title: 'Wholesalers & distributors',
    question: 'What demand is coming in, and what have we committed to?',
    description: 'See incoming requests with the customer, products, terms and current status in one place.',
    needs: ['Structured demand', 'Customer context', 'Clear commitments'],
  },
  {
    icon: Store,
    title: 'Retailers & business buyers',
    question: 'Was my request received, confirmed and moved forward?',
    description: 'Follow the order journey with less uncertainty and less repeated follow-up.',
    needs: ['Clear requests', 'Visible confirmation', 'Shared progress'],
  },
  {
    icon: UsersRound,
    title: 'Sales & operations teams',
    question: 'Who owns the next action, and where does this order need attention?',
    description: 'Work from the same order record while keeping hand-offs and responsibilities visible.',
    needs: ['Clear ownership', 'Fewer hand-off gaps', 'Reliable records'],
  },
];

export const AudienceSection = () => (
  <section id="audience" className="section-shell bg-slate-950 text-white">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
        <div>
          <p className="section-kicker text-orange-300">Who it&apos;s for</p>
          <h2 className="mt-5 max-w-3xl text-4xl font-extrabold leading-tight tracking-[-0.035em] text-white sm:text-5xl">
            One order. Different questions. Shared clarity.
          </h2>
        </div>
        <p className="max-w-xl text-lg leading-8 text-slate-300 lg:justify-self-end">
          Every role needs a different view of the work, but no one should have to reconstruct the story from scattered conversations.
        </p>
      </div>

      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {audiences.map((audience) => (
          <article key={audience.title} className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.055] p-7 backdrop-blur sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white">
              <audience.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-7 text-xl font-extrabold tracking-tight">{audience.title}</h3>
            <p className="mt-4 text-sm font-bold leading-6 text-orange-200">“{audience.question}”</p>
            <p className="mt-4 leading-7 text-slate-400">{audience.description}</p>
            <ul className="mt-7 grid gap-3 border-t border-white/10 pt-6">
              {audience.needs.map((need) => (
                <li key={need} className="flex items-center gap-3 text-sm text-slate-300">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                    <Check className="h-3 w-3" />
                  </span>
                  {need}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="mt-10 rounded-3xl border border-white/10 bg-gradient-to-r from-primary/15 via-white/[0.04] to-transparent px-7 py-6 sm:flex sm:items-center sm:justify-between sm:gap-8 sm:px-9">
        <p className="text-lg font-extrabold">Different responsibilities should not mean different versions of the truth.</p>
        <p className="mt-3 text-sm leading-6 text-slate-400 sm:mt-0 sm:max-w-md sm:text-right">
          MPANGO is designed around one shared order record with context that stays connected.
        </p>
      </div>
    </div>
  </section>
);
