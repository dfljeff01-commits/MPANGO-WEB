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
              <p className="font-semibold text-orange-800">For wholesalers in East Africa</p>
              <h1 className="mt-5 text-[clamp(2.7rem,5.5vw,4.8rem)] font-semibold leading-[1.03] tracking-[-0.055em]">Your wholesale business,<br />in one place.</h1>
              <p className="mt-6 max-w-md text-xl leading-relaxed text-zinc-600">Keep track of your customers, orders, stock and payments with MPANGO.</p>
              <a href="#trial" className="mt-7 inline-block font-semibold text-orange-900 underline underline-offset-4">Try it free for 1–3 months ↓</a>
            </div>
            <Trial />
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
      </main>
      <footer className="border-t px-5 py-10 pb-24 text-center text-sm text-zinc-600">© {new Date().getFullYear()} MPANGO · <a className="underline" href="#trial">Request a free trial</a></footer>
      <Support />
    </>
  );
}
