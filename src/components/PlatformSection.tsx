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
    title: 'Capture every order',
    description: 'Keep the request, customer and selected products together from the first step.',
  },
  {
    icon: CreditCard,
    number: '02',
    title: 'Keep payment context clear',
    description: 'Record agreed terms and confirmation status alongside the order they belong to.',
  },
  {
    icon: PackageCheck,
    number: '03',
    title: 'Share fulfilment progress',
    description: 'Make preparation, dispatch and delivery status easier for every role to follow.',
  },
  {
    icon: BarChart3,
    number: '04',
    title: 'Learn from activity',
    description: 'Build a more useful record of demand, customer activity and day-to-day operations.',
  },
];

export const PlatformSection = () => (
  <section id="platform" className="section-shell bg-[#f8f7f4]">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="section-kicker">The platform</p>
          <h2 className="section-title mt-5">The order is only the start. The gaps around it create the friction.</h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Calls, chats and spreadsheets help work move quickly—until details become separated. MPANGO keeps the core order record together so people spend less time rebuilding context.
          </p>

          <div className="mt-9 rounded-2xl border border-orange-200 bg-orange-50 p-5">
            <p className="text-sm font-bold text-orange-900">The intended experience</p>
            <p className="mt-2 text-sm leading-6 text-orange-800/80">
              Less chasing for updates, fewer missing details and more confidence about what needs to happen next.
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
