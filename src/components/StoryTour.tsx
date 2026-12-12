import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, ClipboardCheck, ContactRound, History, PackageOpen, Truck, UserPlus } from 'lucide-react';
import { BalanceReceipt, CashSheet, StockShelf } from './TradeExamples';
import './story.css';

const stops = [
  ['balance', 'Unpaid bills'],
  ['handover', 'Staff changes'],
  ['repeat', 'Repeat orders'],
  ['lost', 'Missing orders'],
  ['warehouse', 'Stock on hand'],
  ['units', 'Packing errors'],
  ['split', 'Split packs'],
  ['closing', 'Cash collection'],
  ['terms', 'New customers'],
  ['restock', 'Restocking'],
] as const;

const chapters = [
  { start: 0, title: 'Taking orders', mobile: 'Orders' },
  { start: 4, title: 'In the warehouse', mobile: 'Stock' },
  { start: 7, title: 'Closing the day', mobile: 'Closing' },
];

function TourNav() {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const sections = stops.map(([id]) => document.getElementById(id)!);
    let frame = 0;
    function update() {
      frame = 0;
      const line = window.innerWidth < 768 ? 152 : 175;
      const tops = sections.map(el => el.getBoundingClientRect().top);
      let active = 0;
      tops.forEach((top, i) => {
        if (top <= line && top > tops[active] + 1) active = i;
      });
      // Preserve a selected column when multiple examples share a desktop row.
      const selected = stops.findIndex(([id]) => location.hash === '#' + id);
      if (selected >= 0 && Math.abs(tops[selected] - tops[active]) < 2) active = selected;
      setCurrent(active);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener('hashchange', schedule);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('hashchange', schedule);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  function jump(i: number) {
    const id = stops[i][0];
    if (location.hash === '#' + id) document.getElementById(id)?.scrollIntoView();
    else location.hash = id;
    setCurrent(i);
  }

  return (
    <nav className="tour-nav" aria-label="Product tour">
      <div className="wrap flex items-center justify-between gap-3">
        <div className="chapter-links">
          {chapters.map(({start,title,mobile},i) => (
            <a key={title} href={'#'+stops[start][0]}
              aria-current={current >= start && current < (chapters[i+1]?.start ?? stops.length) ? 'step' : undefined}>
              <span className="hidden md:inline">{title}</span><span className="md:hidden">{mobile}</span>
            </a>
          ))}
        </div>
        <div className="flex items-center">
          <select aria-label="Choose a challenge" value={current} onChange={e => jump(Number(e.target.value))}>
            {stops.map(([id,label],i) => <option key={id} value={i}>{i+1}. {label}</option>)}
          </select>
          <button type="button" disabled={!current} aria-label="Previous challenge" onClick={() => jump(current - 1)}><ArrowUp size={17}/></button>
          <button type="button" disabled={current === stops.length-1} aria-label="Next challenge" onClick={() => jump(current + 1)}><ArrowDown size={17}/></button>
        </div>
      </div>
      <div className="tour-progress" style={{width: (current + 1) * 10 + '%'}}/>
    </nav>
  );
}

function Label({ step }: { step: number }) {
  return <p className="eyebrow">{String(step).padStart(2,'0')} · {stops[step-1][1]}</p>;
}

export function StoryTour() {
  const [quantity, setQuantity] = useState(8);
  const left = 14 - quantity;
  return (
    <section id="benefits" aria-label="A day in wholesale">
      <TourNav />
      <div className="wrap">
        <article className="spread scene" id="balance">
          <div>
            <Label step={1}/>
            <h2>Hilltop calls again.<br/><em>What’s still due?</em></h2>
            <p>The shop wants eight more cartons of cooking oil. Before you agree, check the last sale in MPANGO. Hilltop originally paid KES 8,000 on a KES 12,000 bill.</p>
            <p className="caption">Try recording the difference on the sample receipt.</p>
          </div>
          <BalanceReceipt />
        </article>
        <div className="counter-stories">
          <article id="handover" className="scene">
            <ContactRound/><Label step={2}/>
            <h3>Your rep leaves. Can you still reach the shop?</h3>
            <p>Keep the buyer’s contact details with their orders. A colleague can pick up the conversation without the old rep’s phone.</p>
          </article>
          <article id="repeat" className="scene">
            <History/><Label step={3}/>
            <h3>“The usual, plus two.” How many is that?</h3>
            <p>Look up order #0142. Hilltop bought six cartons last time. Read back eight for this delivery.</p>
          </article>
          <article id="lost" className="scene">
            <ClipboardCheck/><Label step={4}/>
            <h3>Did the order reach the office?</h3>
            <p>Enter the request under Hilltop Stores. Ask the warehouse to match the goods to order #0143 before releasing them.</p>
          </article>
        </div>
      </div>
      <article id="warehouse" className="warehouse-band">
        <div className="wrap spread scene">
          <div>
            <Label step={5}/>
            <h2>How much is left<br/><em>after this order?</em></h2>
            <p>Check what you have before promising a delivery. Try changing Hilltop’s eight cartons and see what stays on the shelf.</p>
          </div>
          <StockShelf quantity={quantity} setQuantity={setQuantity} />
        </div>
      </article>
      <div className="wrap packing-stories">
        <article id="units" className="scene">
          <Label step={6}/>
          <h3>Bottles or cartons?</h3>
          <p>Read the unit back to the buyer. Multiply the number of cartons by 12 to check the bottle count.</p>
          <div className="pack-math" aria-live="polite"><Truck/>{quantity} {quantity === 1 ? 'carton' : 'cartons'} × 12 <span>{quantity * 12} bottles</span></div>
        </article>
        <article id="split" className="scene">
          <Label step={7}/>
          <h3>What happens when you break a carton?</h3>
          <p>Another shop wants five bottles. {left ? 'Open a carton and count the remaining seven bottles as loose stock.' : 'All 14 cartons are spoken for. Check for more stock before accepting this order.'}</p>
          <div className="pack-math"><PackageOpen/>{left ? <>{left - 1} sealed {left === 2 ? 'carton' : 'cartons'} <span>+ 7 bottles</span></> : 'No stock left'}</div>
        </article>
      </div>
      <div className="closing-band">
        <article id="closing" className="wrap spread scene">
          <div>
            <Label step={8}/>
            <h2>Two stops.<br/><em>Does the cash add up?</em></h2>
            <p>The driver hands in KES 11,500. Match Hilltop’s original payment and the Market Road collection to the two receipts.</p>
          </div>
          <CashSheet />
        </article>
        <div className="wrap closing-stories">
          <article id="terms" className="scene">
            <Label step={9}/>
            <h3>A new shop asks for credit.</h3>
            <p>Check for previous purchases first. With no payment history, you might agree on payment at delivery for the first order.</p>
            <div className="flex items-center gap-3 font-bold"><UserPlus size={20}/>Example · Payment on delivery</div>
          </article>
          <article id="restock" className="scene">
            <Label step={10}/>
            <h3>What needs restocking first?</h3>
            <p>Compare stock with a week’s sales. In this example, oil will run out first.</p>
            <div className="cover-row">Oil <span><i className="w-1/4"/></span> ½ week left</div>
            <div className="cover-row">Rice <span><i className="w-full"/></span> 2 weeks left</div>
          </article>
        </div>
      </div>
    </section>
  );
}
