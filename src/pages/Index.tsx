import { StoryTour } from '@/components/StoryTour';
import { ArrowRight } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Trial } from '@/components/Trial';
import { Support } from '@/components/Support';

export default function Index() {
  return (
    <div className="bg-[#fcfaf5] text-[#0a3431]">
      <Navbar />
      <main id="home">
        <section className="warehouse-hero text-white">
          <div className="mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-10 lg:py-36 lg:pt-44">
            <p className="mb-6 flex items-center gap-3 text-sm font-semibold"><span className="h-0.5 w-9 bg-orange-600" />Wholesale software for East Africa</p>
            <h1 className="max-w-[680px] text-[clamp(2.8rem,5.4vw,5rem)] font-semibold leading-[1.03] tracking-[-0.055em]">Another order.<br />Has the last one <span className="text-orange-300">been paid?</span></h1>
            <p className="mt-7 max-w-lg text-xl leading-8 text-white/95">MPANGO brings your customers, orders, stock and payments together. Give a shop an answer without chasing your rep or digging through notebooks.</p>
            <a href="#benefits" className="mt-8 inline-flex items-center gap-4 rounded-full bg-orange-300 px-5 py-4 font-semibold text-teal-950 hover:bg-orange-200">See how it works <ArrowRight size={18}/></a>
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
