import { Navbar } from '@/components/Navbar';
import { Trial } from '@/components/Trial';
import { Support } from '@/components/Support';
import { Boxes, NotebookTabs, Wallet } from 'lucide-react';

const benefits = [
  [NotebookTabs, 'Keep customers close', 'When a shop calls again, find their last order even if your sales rep is away.'],
  [Boxes, 'Know what’s in stock', 'See what’s left on the shelf before you promise the next delivery.'],
  [Wallet, 'Follow up on payments', 'See which shops have paid and who still owes you money.'],
] as const;

export default function Index() {
  return (
    <>
      <Navbar />
      <main id="home">
        <section className="bg-[linear-gradient(165deg,#fff_20%,#fff1df)]">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-14 pt-28 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-36">
            <div>
              <p className="font-semibold text-orange-800">MPANGO · East Africa</p>
              <h1 className="mt-5 text-[clamp(2.5rem,4.6vw,4.4rem)] font-semibold leading-[1.06] tracking-[-0.05em]">Order and stock management software for wholesalers.</h1>
              <p className="mt-6 max-w-lg text-xl leading-relaxed text-zinc-600">When a shop places an order, use MPANGO to check stock, record the sale and see how much the customer still owes.</p>
              <a href="#benefits" className="mt-7 inline-block font-semibold text-orange-900 underline underline-offset-4">See how it works ↓</a>
            </div>
            <article className="rounded-3xl bg-white p-6 shadow-xl shadow-orange-950/5 sm:p-9">
              <p className="text-sm font-medium text-zinc-500">Example sale · Order 0142</p>
              <h2 className="mt-2 text-2xl font-semibold">Hilltop Stores</h2>
              <p className="mt-5">Cooking oil · 6 cartons × KES 2,000</p>
              <dl className="mt-5 divide-y border-t tabular-nums">
                {[['Stock before sale','20 cartons'],['Stock remaining','14 cartons'],['Order total','KES 12,000'],['Paid','KES 8,000']].map(([label,value]) => (
                  <div className="flex justify-between gap-2 py-3" key={label}><dt className="text-zinc-600">{label}</dt><dd className="font-medium">{value}</dd></div>
                ))}
                <div className="flex flex-wrap justify-between gap-2 pt-5 text-lg font-semibold text-orange-800"><dt>Still owed</dt><dd>KES 4,000</dd></div>
              </dl>
            </article>
          </div>
        </section>
        <section id="benefits" className="mx-auto grid max-w-6xl scroll-mt-20 gap-9 px-6 py-16 sm:px-8 md:grid-cols-3">
          {benefits.map(([Icon,title,copy]) => (
            <article key={title}>
              <Icon className="mb-4 text-orange-700" aria-hidden="true" />
              <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
              <p className="mt-2 leading-7 text-zinc-600">{copy}</p>
            </article>
          ))}
        </section>
        <div className="bg-zinc-50 px-5 py-14"><div className="mx-auto max-w-xl"><Trial /></div></div>
      </main>
      <footer className="border-t px-5 py-10 pb-24 text-center text-sm text-zinc-600">© {new Date().getFullYear()} MPANGO · <a className="underline" href="#trial">Request a free trial</a></footer>
      <Support />
    </>
  );
}
