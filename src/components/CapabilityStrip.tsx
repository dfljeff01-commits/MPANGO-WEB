import { BarChart3, Boxes, CreditCard, PackageCheck, ShoppingBasket, UsersRound } from 'lucide-react';

const capabilities = [
  { icon: Boxes, label: 'Missing orders' },
  { icon: ShoppingBasket, label: 'Order errors' },
  { icon: CreditCard, label: 'Cash collection' },
  { icon: PackageCheck, label: 'Reaching shops' },
  { icon: UsersRound, label: 'Slow dispatch' },
  { icon: BarChart3, label: 'Stock decisions' },
];

export const CapabilityStrip = () => (
  <section className="border-b border-slate-200 bg-white" aria-label="MPANGO capability areas">
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <p className="mb-5 text-center text-xs font-bold uppercase tracking-[0.18em] text-slate-600">
        What slows your business down?
      </p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {capabilities.map((capability, i) => (
          <a href={`#issue-${i}`} onClick={() => {
            const issue = document.getElementById(`issue-${i}`);
            if (issue instanceof HTMLDetailsElement) issue.open = true;
          }} key={capability.label} className="flex items-center justify-center gap-2 rounded-xl bg-orange-50 hover:bg-orange-200 px-3 py-3 text-center text-sm font-semibold text-slate-700">
            <capability.icon className="h-4 w-4 shrink-0 text-primary" />
            <span>{capability.label}</span>
          </a>
        ))}
      </div>
    </div>
  </section>
);
