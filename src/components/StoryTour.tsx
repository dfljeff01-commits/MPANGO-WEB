import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Pause, Play } from 'lucide-react';
import './story.css';

const scenes = [
  ['Unpaid bills', 'Did Hilltop pay the last bill?', 'Match the payment to the sale before extending more credit.', 'Order #0142', 'Invoice|KES 12,000', 'Received|KES 8,000', 'Still due|KES 4,000'],
  ['Lost orders', 'What if an order never reaches the office?', 'Record the request under the shop’s name. Ask the warehouse to check the order number before releasing goods.', 'Hilltop Stores', 'New request|8 cartons', 'Order recorded|#0143', 'Check at dispatch|#0143'],
  ['Staff changes', 'Your rep leaves. Who knows the customer?', 'Open the shop’s record with the next rep. Review the last sale and agree who will follow up.', 'Account handover', 'Customer|Hilltop Stores', 'Last sale|#0142', 'Follow up on|KES 4,000'],
  ['Stock promises', 'Can you promise all eight cartons?', 'Check what is available before confirming the quantity with the shop.', 'Cooking oil', 'In stock|14 cartons', 'Requested|8 cartons', 'Left if filled|6 cartons'],
  ['Packing errors', 'Six bottles or six cartons?', 'Confirm the unit with the buyer. Show the pack size to the person preparing the order.', 'Packing check', 'Buyer confirms|6 cartons', 'Per carton|12 bottles', 'Pack in total|72 bottles'],
  ['Split packs', 'How much is left after opening a carton?', 'Count the sealed cartons and the loose bottles separately so the opened carton is only counted once.', 'Cooking oil · 12 per carton', 'Opening stock|10 cartons', 'Sold|2 cartons + 5 bottles', 'Remaining|7 cartons + 7 bottles'],
  ['Cash collection', 'Which shop paid the driver?', 'Match each collection to its order. Check the total against the cash handed in at closing.', 'Cash reconciliation', 'Hilltop Stores|KES 8,000', 'Market Road|KES 3,500', 'Expected cash|KES 11,500'],
  ['Repeat sales', 'A shop calls for “the usual”. What was it?', 'Check the previous order with the buyer before packing. Confirm any change in quantity.', 'Hilltop Stores', 'Last purchase|6 cartons', 'Extra requested|2 cartons', 'Confirm today|8 cartons'],
  ['New customers', 'A new shop asks for credit. Where do you start?', 'Check its order history and agree payment terms before sending goods. Here the buyer agrees to pay on delivery.', 'First order', 'Previous sales|None', 'Order value|KES 5,000', 'Agreed terms|Pay on delivery'],
  ['Restocking', 'Which product should you buy first?', 'Compare recent sales with stock on hand. At the same sales pace, the oil will run out first.', 'Stock cover · weekly sales', 'Oil · 8 sold|4 left', 'Rice · 6 sold|12 left', 'Reorder first|Cooking oil'],
] as const;

export function StoryTour() {
  const root = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [label, question, answer, title, ...rows] = scenes[index];
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= 0.45), { threshold: [0, 0.45] });
    observer.observe(root.current!);
    return () => observer.disconnect();
  }, []);
  function go(position: number) {
    setPaused(true);
    setIndex((position + scenes.length) % scenes.length);
  }
  return (
    <section ref={root} id="benefits" aria-label="Wholesale scenarios" className="bg-[#073732] text-white">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-10 lg:py-20">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <select aria-label="Choose a challenge" value={index} onChange={e => go(Number(e.target.value))}
            className="rounded-xl border border-white/30 bg-[#073732] p-3 text-sm">
            {scenes.map(([name], i) => <option key={name} value={i}>{i+1}. {name}</option>)}
          </select>
          <div className="flex items-center gap-1">
            <button className="p-3" aria-label="Previous challenge" onClick={() => go(index-1)}><ArrowLeft size={19}/></button>
            <button className="rounded-full bg-white p-3 text-teal-950" aria-label={paused ? 'Play tour' : 'Pause tour'} onClick={() => setPaused(!paused)}>{paused ? <Play size={18}/> : <Pause size={18}/>}</button>
            <button className="p-3" aria-label="Next challenge" onClick={() => go(index+1)}><ArrowRight size={19}/></button>
          </div>
        </div>
        <div key={index} className="story" data-running={visible && !paused} data-manual={paused}>
          <div className="my-7 flex gap-1" aria-hidden="true">
            {scenes.map(([name],i) => <div key={name} className="h-1 flex-1 bg-white/20">
              {i <= index && <div className={i === index ? 'timer h-full bg-orange-300' : 'h-full bg-orange-300'}
                onAnimationEnd={() => setIndex((index+1)%scenes.length)} />}
            </div>)}
          </div>
          <div className="grid items-center gap-6 lg:min-h-[360px] lg:grid-cols-2 lg:gap-20" aria-live={paused ? 'polite' : 'off'}>
            <div>
              <p className="text-sm font-semibold text-orange-300">Inside MPANGO · {index+1} / 10</p>
              <h2 className="reveal mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">{question}</h2>
              <p className="reveal mt-5 text-lg leading-7 text-teal-50" style={{animationDelay:'2s'}}>{answer}</p>
            </div>
            <article className="rounded-3xl bg-white p-5 text-[#093b36] sm:p-9">
              <p className="text-sm text-zinc-600">{label} · Sample data</p>
              <h3 className="my-5 text-2xl font-semibold">{title}</h3>
              <dl>{rows.map((row,i) => {
                const [key,value] = row.split('|');
                return <div key={row} style={{animationDelay: [0.5,1.2,3.2][i]+'s'}}
                  className={'reveal flex flex-wrap justify-between gap-2 py-4 ' + (i===2 ? 'rounded-xl bg-orange-50 px-3 text-orange-900' : 'border-t')}>
                  <dt className="flex items-center gap-2">{i===2 && <CheckCircle2 size={18}/>}{key}</dt><dd className="font-semibold">{value}</dd>
                </div>;
              })}</dl>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
