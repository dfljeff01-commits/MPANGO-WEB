import { Navbar } from '@/components/Navbar';
import { Trial } from '@/components/Trial';
import { Support } from '@/components/Support';
export default function Index() {
  return (
    <>
      <Navbar />
      <main id="home">
        <section className="bg-[linear-gradient(155deg,#fff_20%,#ffedda)] px-5 pb-20 pt-32 text-center sm:pb-28 sm:pt-40">
          <p className="font-semibold text-orange-800">For wholesalers in East Africa</p>
          <h1 className="mx-auto mt-6 max-w-5xl text-[clamp(2.5rem,5.8vw,5.25rem)] font-semibold leading-[1.06] tracking-[-0.055em]">
            Your sales rep is away.<br />
            <span className="text-orange-800">Who knows what the shop owes?</span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-zinc-700 sm:text-xl">
            Hilltop Stores calls to reorder cooking oil. The last order is on your rep’s phone, the stock count is in a notebook and the shop says it already paid part of the bill.
          </p>
          <p className="mt-4 text-lg font-medium">How many calls will it take to confirm the next order?</p>
          <a href="#benefits" className="mt-8 inline-block rounded-full bg-zinc-950 px-6 py-3 font-medium text-white hover:bg-zinc-700">See how MPANGO helps ↓</a>
        </section>
        <section id="benefits" className="scroll-mt-16">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:py-24">
            <div>
              <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">One place to check before you say yes.</h2>
              <p className="mt-6 text-lg leading-relaxed text-zinc-700">MPANGO is software for wholesalers. Your team can look up a customer’s orders, check available stock and see what’s been paid.</p>
              <p className="mt-5 text-lg leading-relaxed text-zinc-700">Open Hilltop’s last order. They bought six cartons and paid KES 8,000. You can now discuss the KES 4,000 balance and confirm how many of the 14 cartons left they need.</p>
            </div>
            <article className="rounded-3xl bg-zinc-50 p-6 border border-zinc-200 sm:p-9">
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
        <div className="bg-zinc-50 px-5 py-14"><div className="mx-auto max-w-xl"><Trial /></div></div>
      </main>
      <footer className="border-t px-5 py-10 pb-24 text-center text-sm text-zinc-600">© {new Date().getFullYear()} MPANGO</footer>
      <Support />
    </>
  );
}
