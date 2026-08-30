import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  PackageCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const workspaceItems = [
  {
    icon: ClipboardList,
    label: 'Order received',
    detail: 'Ready for review',
    tone: 'bg-orange-50 text-orange-700',
  },
  {
    icon: CreditCard,
    label: 'Terms recorded',
    detail: 'Confirmation pending',
    tone: 'bg-sky-50 text-sky-700',
  },
  {
    icon: PackageCheck,
    label: 'Dispatch planned',
    detail: 'Status shared',
    tone: 'bg-emerald-50 text-emerald-700',
  },
];

export const HeroSection = () => {
  return (
    <section id="home" className="relative overflow-hidden bg-slate-950 pb-20 pt-32 text-white sm:pb-24 sm:pt-36 lg:min-h-[780px] lg:pb-28 lg:pt-40">
      <div className="hero-grid absolute inset-0 opacity-35" aria-hidden="true" />
      <div className="absolute -left-32 top-12 h-80 w-80 rounded-full bg-primary/20 blur-[110px]" aria-hidden="true" />
      <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-amber-300/10 blur-[120px]" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-200 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-orange-400 shadow-[0_0_16px_rgba(251,146,60,0.9)]" />
            Built for East African wholesale operations
          </div>

          <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl lg:text-7xl">
            Know what&apos;s happening with every order.
            <span className="mt-2 block text-gradient">Keep trade moving from request to delivery.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
            MPANGO is being built as a shared workspace for wholesalers, retailers and operations teams
            to coordinate orders, payment status and fulfilment without losing context across calls, chats and spreadsheets.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-[52px] rounded-full px-7 text-base font-bold shadow-brand">
              <a href="#workflow">
                See how MPANGO works
                <ArrowRight className="h-5 w-5" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-[52px] rounded-full border-white/20 bg-white/5 px-7 text-base font-bold text-white hover:bg-white/10 hover:text-white">
              <a href="#audience">Who it&apos;s for</a>
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-300">
            {['Fewer missed details', 'Clearer ownership', 'One shared order record'].map((item) => (
              <span key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-orange-400" />
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:mx-0 lg:justify-self-end">
          <div className="absolute -inset-8 rounded-[2.5rem] bg-gradient-to-br from-primary/25 to-transparent blur-3xl" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/[0.08] p-3 shadow-2xl backdrop-blur-xl">
            <div className="rounded-[1.5rem] bg-slate-50 p-5 text-slate-950 sm:p-7">
              <div className="flex items-start justify-between gap-5 border-b border-slate-200 pb-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Illustrative workspace</p>
                  <h2 className="mt-2 text-xl font-extrabold tracking-tight">One order, shared context</h2>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-white">
                  <BarChart3 className="h-5 w-5" />
                </div>
              </div>

              <div className="mt-5 grid gap-3">
                {workspaceItems.map((item, index) => (
                  <div key={item.label} className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-transform hover:-translate-y-0.5">
                    <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.tone}`}>
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-4">
                        <p className="font-bold text-slate-900">{item.label}</p>
                        <span className="text-xs font-bold text-slate-400">0{index + 1}</span>
                      </div>
                      <p className="mt-1 text-sm text-slate-500">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-2xl bg-slate-950 p-5 text-white">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-orange-300">One shared view</p>
                    <p className="mt-2 text-sm leading-6 text-slate-300">Give every role the context needed to move the order forward.</p>
                  </div>
                  <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary sm:flex">
                    <ArrowRight className="h-5 w-5" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
