import {
  ArrowDownRight,
  BarChart3,
  CreditCard,
  PackageCheck,
  ShoppingBasket,
} from 'lucide-react';

const capabilities = [
  {
    icon: ShoppingBasket,
    number: '01',
    title: 'Centralised ordering',
    description: 'Bring catalogue selection, order capture and status updates into one consistent workflow.',
  },
  {
    icon: CreditCard,
    number: '02',
    title: 'Payment coordination',
    description: 'Record payment terms and confirmation states alongside the order they belong to.',
  },
  {
    icon: PackageCheck,
    number: '03',
    title: 'Fulfilment visibility',
    description: 'Give teams a shared view as orders move through preparation, dispatch and delivery.',
  },
  {
    icon: BarChart3,
    number: '04',
    title: 'Operational insight',
    description: 'Turn structured activity into a clearer view of demand, customers and day-to-day performance.',
  },
];

export const PlatformSection = () => (
  <section id="platform" className="section-shell bg-[#f8f7f4]">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="section-kicker">The platform</p>
          <h2 className="section-title mt-5">A connected workflow, not another disconnected tool.</h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Wholesale operations often live across calls, messages, spreadsheets and memory. MPANGO brings the essential steps into a structured workspace that is easier to follow and easier to improve.
          </p>

          <div className="mt-9 rounded-2xl border border-orange-200 bg-orange-50 p-5">
            <p className="text-sm font-bold text-orange-900">Designed with an honest MVP boundary</p>
            <p className="mt-2 text-sm leading-6 text-orange-800/80">
              Final integrations and country-specific workflows will be validated during rollout rather than presented as finished today.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {capabilities.map((capability, index) => (
            <article
              key={capability.title}
              className={`surface-card group min-h-[280px] p-7 sm:p-8 ${index === 1 || index === 3 ? 'sm:translate-y-8' : ''}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white transition-colors group-hover:bg-primary">
                  <capability.icon className="h-5 w-5" />
                </div>
                <span className="text-sm font-black tracking-[0.16em] text-slate-300">{capability.number}</span>
              </div>
              <h3 className="mt-10 text-xl font-extrabold tracking-tight text-slate-950">{capability.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{capability.description}</p>
              <ArrowDownRight className="mt-7 h-5 w-5 text-primary transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
            </article>
          ))}
        </div>
      </div>
    </div>
  </section>
);
