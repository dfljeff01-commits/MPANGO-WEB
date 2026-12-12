import { ArrowDown, ArrowUp, Plus, ReceiptText } from 'lucide-react';
import { StoryTour } from '@/components/StoryTour';
import { Navbar } from '@/components/Navbar';
import { Trial } from '@/components/Trial';

const questions = [
  ['Can I start with just one shop?', 'Yes. Pick a regular customer and a few products you know well. Compare one order with your own records before bringing in the rest of your team.'],
  ['What if my customers still order by phone?', 'Keep taking calls as usual. Enter the products and quantities in MPANGO, then read the order back to the buyer before packing.'],
  ['Do I need to share my customer list here?', 'No. Only enter your own name and contact details. Keep your customer records and balances private.'],
  ['What happens after I request a trial?', 'Our team will contact you about getting started. The form sends a request. It does not create an account.'],
];

export default function Index() {
  return (
    <div className="wholesale-site">
      <a className="skip-link" href="#benefits">Skip to product tour</a>
      <Navbar />
      <main id="home">
        <section className="warehouse-hero">
          <div className="wrap hero-layout">
            <div>
              <p className="eyebrow">Wholesale software for East Africa</p>
              <h1>A new order.<br /><em>An old balance.</em></h1>
              <p className="hero-summary">A shop wants more stock. Has it paid for the last delivery? With MPANGO, check orders, stock and payments while the buyer is still on the phone.</p>
              <a href="#benefits" className="button-apricot">Follow a wholesale order <ArrowDown size={19}/></a>
            </div>
            <a className="hero-balance" href="#balance">
              <span className="flex items-center gap-2 text-sm"><ReceiptText size={18}/> Hilltop Stores <span className="ml-auto text-xs">Sample sale</span></span>
              <span className="flex items-baseline gap-2"><strong>KES 4,000</strong> to collect</span>
              <span className="flex items-center justify-between text-sm">Explore this example <ArrowDown size={16}/></span>
            </a>
          </div>
        </section>
        <StoryTour />
        <section id="start" className="wrap start-layout">
          <div>
            <p className="eyebrow">Getting started</p>
            <h2>Try it with <em>one shop.</em></h2>
            <p className="mt-5 text-lg">Pick a familiar order. See how easily your team can answer the next call.</p>
            <div className="mt-7 divide-y border-y">
              {questions.map(([q,a]) => (
                <details key={q} className="group py-5">
                  <summary className="flex cursor-pointer items-center justify-between gap-3 font-bold">
                    {q}<Plus size={19} aria-hidden="true" className="shrink-0 group-open:rotate-45"/>
                  </summary>
                  <p className="mt-3 leading-7">{a}</p>
                </details>
              ))}
            </div>
          </div>
          <Trial />
        </section>
      </main>
      <footer className="bg-[#073732] py-12 pb-24 text-white">
        <div className="wrap flex flex-wrap items-center justify-between gap-6 text-sm">
          <span>© {new Date().getFullYear()} MPANGO</span>
          <a className="flex items-center gap-2" href="#home">Back to top <ArrowUp size={16}/></a>
        </div>
      </footer>
    </div>
  );
}
