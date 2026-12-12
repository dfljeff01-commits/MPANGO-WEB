import { useState } from 'react';
import { ArrowRight, Boxes, ReceiptText, Users, Wallet } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Trial } from '@/components/Trial';
import { Support } from '@/components/Support';

const views = [
  { icon: Wallet, label: 'Payments', question: 'Did they settle the last bill?', copy: 'Check what came in before agreeing to more credit.', rows: [['Last sale','KES 12,000'],['Received','KES 8,000'],['Still owed','KES 4,000']] },
  { icon: Boxes, label: 'Stock', question: 'Can we fill the next order?', copy: 'Compare the quantity on hand with what the shop wants before you promise delivery.', rows: [['Cooking oil','14 cartons'],['New request','8 cartons'],['Left if filled','6 cartons']] },
  { icon: ReceiptText, label: 'Orders', question: 'What did they buy last time?', copy: 'Check the product, pack size and agreed price while the customer is still on the phone.', rows: [['Cooking oil','6 cartons'],['Per carton','KES 2,000'],['Order total','KES 12,000']] },
  { icon: Users, label: 'Customers', question: 'What if the sales rep is away?', copy: 'A colleague can pick up the conversation with the shop’s last purchase and open balance in front of them.', rows: [['Account','Hilltop Stores'],['Last order','#0142'],['To collect','KES 4,000']] },
];

export default function Index() {
  const [active, setActive] = useState(0);
  const view = views[active];
  return (
    <div className="bg-[#fcfaf5] text-[#0a3431]">
      <Navbar />
      <main id="home">
        <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-28 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:pb-24 lg:pt-36">
          <div>
            <p className="mb-6 flex items-center gap-3 text-sm font-semibold"><span className="h-0.5 w-9 bg-orange-600" />Wholesale software for East Africa</p>
            <h1 className="text-[clamp(2.8rem,5.4vw,5rem)] font-semibold leading-[1.03] tracking-[-0.055em]">Another order.<br />Has the last one <span className="text-[#be480f]">been paid?</span></h1>
            <p className="mt-7 max-w-lg text-xl leading-8 text-[#415b57]">MPANGO brings your customers, orders, stock and payments together. Give a shop an answer without chasing your rep or digging through notebooks.</p>
            <a href="#benefits" className="mt-8 inline-flex items-center gap-4 rounded-full bg-[#093b36] px-6 py-4 font-semibold text-white hover:bg-teal-800">Explore a sample sale <ArrowRight size={18}/></a>
          </div>
          <div className="relative">
            <img src="/wholesale.webp" width="1254" height="1254" alt="A wholesaler checking an order among cartons of cooking oil" className="w-full rounded-[2rem] rounded-tr-[6rem]" />
            <a href="#benefits" className="absolute -bottom-6 left-3 flex items-center gap-4 rounded-2xl bg-white p-4 shadow-xl sm:-left-6 sm:p-5">
              <Wallet className="rounded-xl bg-orange-100 p-3 text-orange-800" size={48}/>
              <span><span className="block text-xs text-zinc-600">Sample · Hilltop Stores</span><strong className="text-lg">KES 4,000 due</strong></span>
              <ArrowRight size={18}/>
            </a>
          </div>
        </section>
        <section id="benefits" className="bg-[#073732] text-white">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-10 lg:py-24">
            <p className="font-semibold text-orange-300">Inside MPANGO</p>
            <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">Hilltop Stores wants eight more cartons. What do you check first?</h2>
            <div className="mt-10 grid items-center gap-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
              <div role="group" aria-label="Choose a business question">
                {views.map(({icon: Icon,label,question},i) => (
                  <button key={label} aria-pressed={active===i} onClick={() => {
                      setActive(i);
                      if (window.innerWidth < 1024) document.getElementById('sample')?.scrollIntoView({block:'nearest'});
                    }} className="flex w-full items-center gap-4 border-b border-white/20 py-5 text-left text-white/80 hover:text-white aria-pressed:text-orange-300">
                    <Icon className="shrink-0" /><span className="flex-1 text-lg font-medium">{question}</span>{active===i && <ArrowRight className="shrink-0"/>}
                  </button>
                ))}
              </div>
              <article id="sample" aria-live="polite" className="rounded-3xl bg-white p-5 text-[#093b36] sm:p-9">
                <div className="flex justify-between text-sm font-medium"><span>MPANGO / {view.label}</span><span>Sample data</span></div>
                <h3 className="my-6 text-3xl font-semibold tracking-tight">Hilltop Stores</h3>
                <dl className="tabular-nums">{view.rows.map(([k,v],i)=><div key={k} className={i===2?'flex flex-wrap justify-between gap-2 rounded-xl bg-orange-50 p-4 font-bold text-orange-900':'flex flex-wrap justify-between gap-2 border-t px-4 py-4'}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
                <p className="mt-5 text-zinc-600">{view.copy}</p>
              </article>
            </div>
          </div>
        </section>
        <section id="start" className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 sm:px-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Start with one shop you know.</h2>
            <p className="mt-6 text-lg leading-8">Pick a regular customer. Enter their next order, check what leaves the shelf and record what they pay. When they call again, see if you can answer without opening your notebook.</p>
            <div className="mt-8 divide-y border-y">
              {[
                ['Can I start with a few products?', 'Yes. Try the items your regular customers order most often. You can check the quantities against your own records.'],
                ['Do I need to share customer details here?', 'No. Use your own name and contact details. Keep customer names and balances out of the form.'],
                ['What happens after I request a trial?', 'The MPANGO team will contact you to help you get started. Submitting the form does not create an account.'],
              ].map(([q,a])=><details key={q} className="py-5"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-3 leading-7">{a}</p></details>)}
            </div>
          </div>
          <Trial />
        </section>
      </main>
      <footer className="bg-[#073732] px-6 py-12 pb-24 text-center text-white">© {new Date().getFullYear()} MPANGO · <a href="#home" className="underline">Back to top</a></footer>
      <Support />
    </div>
  );
}
