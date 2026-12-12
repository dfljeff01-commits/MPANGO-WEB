import { ArrowUpRight } from 'lucide-react';

const footerLinks = [
  { label: 'Order control', href: '#platform' },
  { label: "Challenges", href: '#audience' },
  { label: 'First steps', href: '#workflow' },
  { label: 'FAQ', href: '#faq' },
  { label: 'MVP status', href: '#mvp-status' },
];

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-xl">
            <a href="#home" className="inline-flex items-center gap-3" aria-label="MPANGO home">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-lg font-black text-white">M</span>
              <span className="text-lg font-extrabold tracking-tight">MPANGO</span>
            </a>
            <p className="mt-5 leading-7 text-slate-400">
              Helping wholesalers keep customer relationships and order history with the business.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-orange-300">
              <span className="h-2 w-2 rounded-full bg-orange-400" />
              MVP in development
            </div>
          </div>

          <nav className="grid grid-cols-2 gap-x-8 gap-y-3 sm:flex sm:flex-wrap sm:justify-end" aria-label="Footer navigation">
            {footerLinks.map((link) => (
              <a key={link.href} href={link.href} className="group inline-flex items-center gap-1 text-sm font-semibold text-slate-400 transition-colors hover:text-white">
                {link.label}
                <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} MPANGO. Product preview.</p>
          <p>Official company and legal details will be published before launch.</p>
        </div>
      </div>
    </footer>
  );
};
