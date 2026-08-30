import { BarChart3, CheckCircle2, PackageCheck, ShoppingCart, Store } from 'lucide-react';

const steps = [
  {
    icon: Store,
    number: '01',
    title: 'Prepare the order',
    description: 'A retailer or business buyer prepares a clear request from the available catalogue.',
  },
  {
    icon: ShoppingCart,
    number: '02',
    title: 'Review and confirm',
    description: 'The wholesaler reviews availability, agreed terms and the complete order record.',
  },
  {
    icon: PackageCheck,
    number: '03',
    title: 'Coordinate fulfilment',
    description: 'Payment and delivery status stay connected to the same operational flow.',
  },
  {
    icon: BarChart3,
    number: '04',
    title: 'Learn from activity',
    description: 'Structured records create a stronger foundation for planning and decisions.',
  },
];

export const WorkflowSection = () => (
  <section id="workflow" className="section-shell overflow-hidden bg-white">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <p className="section-kicker">How it works</p>
        <h2 className="section-title mt-5">A clearer path through every order.</h2>
        <p className="mt-6 text-lg leading-8 text-slate-600">
          Each role sees the same core record while keeping a clear next action at every stage.
        </p>
      </div>

      <div className="relative mt-16">
        <div className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-px bg-slate-200 lg:block" aria-hidden="true" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <article key={step.number} className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl sm:p-7">
              <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border-8 border-white bg-primary text-white shadow-brand">
                <step.icon className="h-6 w-6" />
              </div>
              <p className="mt-8 text-xs font-black uppercase tracking-[0.2em] text-primary">Step {step.number}</p>
              <h3 className="mt-3 text-xl font-extrabold tracking-tight text-slate-950">{step.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{step.description}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-x-7 gap-y-3 text-sm font-semibold text-slate-600">
        {['Fewer repeated follow-ups', 'Clearer next actions', 'More reliable records'].map((benefit) => (
          <span key={benefit} className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            {benefit}
          </span>
        ))}
      </div>
    </div>
  </section>
);
