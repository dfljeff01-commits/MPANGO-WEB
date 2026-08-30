import { BarChart3, Boxes, CreditCard, PackageCheck, ShoppingBasket, UsersRound } from 'lucide-react';

const capabilities = [
  { icon: Boxes, label: 'Catalogue' },
  { icon: ShoppingBasket, label: 'Ordering' },
  { icon: CreditCard, label: 'Payment coordination' },
  { icon: PackageCheck, label: 'Fulfilment' },
  { icon: UsersRound, label: 'Customer records' },
  { icon: BarChart3, label: 'Operational insight' },
];

export const CapabilityStrip = () => (
  <section className="border-b border-slate-200 bg-white" aria-label="MPANGO capability areas">
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <p className="mb-5 text-center text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
        One foundation for the workflows that matter
      </p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {capabilities.map((capability) => (
          <div key={capability.label} className="flex items-center justify-center gap-2 rounded-xl bg-slate-50 px-3 py-3 text-center text-sm font-semibold text-slate-700">
            <capability.icon className="h-4 w-4 shrink-0 text-primary" />
            <span>{capability.label}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);
