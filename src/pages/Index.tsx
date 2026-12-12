import { StoryTour } from '@/components/StoryTour';
import { ArrowRight, Wallet } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Trial } from '@/components/Trial';
import { Support } from '@/components/Support';

export default function Index() {
  return (
    <div className="bg-[#fcfaf5] text-[#0a3431]">
      <Navbar />
      <main id="home">
        <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-28 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:pb-24 lg:pt-36">
          <div>
            <p className="mb-6 flex items-center gap-3 text-sm font-semibold"><span className="h-0.5 w-9 bg-orange-600" />Wholesale software for East Africa</p>
            <h1 className="text-[clamp(2.8rem,5.4vw,5rem)] font-semibold leading-[1.03] tracking-[-0.055em]">Another order.<br />Has the last one <span className="text-[#be480f]">been paid?</span></h1>
            <p className="mt-7 max-w-lg text-xl leading-8 text-[#415b57]">MPANGO brings your customers, orders, stock and payments together. Give a shop an answer without chasing your rep or digging through notebooks.</p>
            <a href="#benefits" className="mt-8 inline-flex items-center gap-4 rounded-full bg-[#093b36] px-6 py-4 font-semibold text-white hover:bg-teal-800">Explore 10 wholesale challenges <ArrowRight size={18}/></a>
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
        <StoryTour />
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
