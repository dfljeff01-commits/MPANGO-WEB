import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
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
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  function go(position: number) {
    const el = track.current;
    const next = Math.min(scenes.length - 1, Math.max(0, position));
    setIndex(next);
    if (el) el.scrollLeft = el.clientWidth * next;
  }

  return (
    <section id="benefits" aria-label="Wholesale scenarios" className="bg-white text-[#073732]">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-10 lg:py-16">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <select aria-label="Choose a challenge" value={index} onChange={e => go(Number(e.target.value))}
            className="rounded-xl border border-teal-900/20 bg-white p-2 text-sm">
            {scenes.map(([name], i) => <option key={name} value={i}>{i+1}. {name}</option>)}
          </select>
          <div className="flex items-center gap-1">
            <button className="rounded-full border p-3 disabled:opacity-30" disabled={!index} aria-label="Previous challenge" onClick={() => go(index-1)}><ArrowLeft size={18}/></button>
            <button className="rounded-full bg-teal-950 p-3 text-white disabled:opacity-30" disabled={index===scenes.length-1} aria-label="Next challenge" onClick={() => go(index+1)}><ArrowRight size={18}/></button>
          </div>
        </div>
        <div className="my-5 flex gap-1" aria-hidden="true">
          {scenes.map(([name],i) => <span key={name} className={'h-1 flex-1 rounded-full ' + (i===index ? 'bg-orange-600' : 'bg-zinc-200')} />)}
        </div>
        <div ref={track} className="tour-track" tabIndex={0} aria-label="Swipe or use left and right arrow keys" role="group"
          onScroll={e => setIndex(Math.max(0, Math.min(scenes.length-1, Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))))}
          onKeyDown={e => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
              e.preventDefault();
              go(index + (e.key === 'ArrowRight' ? 1 : -1));
            }
          }}>
          {scenes.map(([label,question,answer,title,...rows],j) => (
            <article key={label} aria-hidden={index !== j} className="grid content-start items-center gap-6 lg:grid-cols-2 lg:gap-20">
              <div>
                <p className="font-semibold text-orange-800">Inside MPANGO · {j+1} / {scenes.length}</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">{question}</h2>
                <p className="mt-4 text-lg leading-7 text-zinc-600">{answer}</p>
              </div>
              <div className="rounded-3xl bg-[#073732] p-5 text-white sm:p-9">
                <p className="text-sm text-teal-100">{label} · Sample data</p>
                <h3 className="my-4 text-2xl font-semibold">{title}</h3>
                <dl>{rows.map((row,i) => {
                  const [key,value] = row.split('|');
                  return <div key={row} className={'flex flex-wrap justify-between gap-2 py-3 ' + (i===2 ? 'rounded-xl bg-orange-100 px-3 text-orange-950' : 'border-t border-white/20')}>
                    <dt className="flex items-center gap-2">{i===2 && <CheckCircle2 size={18}/>}{key}</dt><dd className="font-semibold">{value}</dd>
                  </div>;
                })}</dl>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap justify-between gap-3 text-sm font-semibold">
          <span className="text-zinc-500">← Swipe to explore →</span>
          {index < scenes.length-1
            ? <button onClick={() => go(index+1)}>Next · {scenes[index+1][0]} →</button>
            : <a href="#trial">Try MPANGO for free ↓</a>}
        </div>
      </div>
    </section>
  );
}
