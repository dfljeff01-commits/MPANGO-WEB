import { useState } from 'react';

const orders = [
  { shop: 'Market Road', amount: 48000, paid: 48000 },
  { shop: 'Hilltop Stores', amount: 32000, paid: 20000 },
  { shop: 'Central Grocers', amount: 24000, paid: 0 },
  { shop: 'Lake View', amount: 18000, paid: 18000 },
];
const money = (value: number) => value.toLocaleString('en-US');

export function PlatformSection() {
  const [selected, select] = useState(2);
  const metrics = [
    { title: 'Sales', value: (o: typeof orders[number]) => o.amount },
    { title: 'Collected', value: (o: typeof orders[number]) => o.paid },
    { title: 'Outstanding', value: (o: typeof orders[number]) => o.amount - o.paid },
  ];
  const active = metrics[selected];
  return (
    <section id="home" className="overflow-hidden bg-[linear-gradient(180deg,#fff_30%,#f5f5f7_70%,#edeef1)] px-3 pb-20 pt-28 text-center text-[#161617] sm:pt-36">
      <p className="text-lg font-semibold tracking-tight">MPANGO for wholesalers</p>
      <h1 className="mx-auto mt-4 max-w-5xl text-[clamp(2.8rem,6.6vw,6rem)] font-semibold leading-[1.02] tracking-[-0.06em]">
        What sold today?<br /><span className="text-[#bf4700]">What’s still owed?</span>
      </h1>
      <p className="mx-auto mt-6 max-w-xl px-2 text-lg leading-snug tracking-tight text-zinc-600 sm:text-2xl">
        Follow each sale from the shop’s first message to the last payment, even when your rep is away.
      </p>
      <div className="my-8 flex flex-wrap items-center justify-center gap-6">
        <a href="#platform" className="rounded-full bg-zinc-950 px-6 py-3 font-medium text-white hover:bg-zinc-700">Explore the numbers</a>
        <a href="#example" className="font-medium text-orange-800 hover:underline">Follow an order ›</a>
      </div>
      <div id="platform" className="relative mx-auto mt-12 max-w-4xl scroll-mt-24 rounded-[2rem] bg-gradient-to-br from-zinc-400 via-zinc-950 to-zinc-500 p-[3px] text-left shadow-[0_32px_50px_-24px_#17171766]">
        <div className="rounded-[29px] bg-[#121214] p-2 sm:p-3">
          <div className="rounded-[20px] bg-white px-3 py-6 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-semibold tracking-tight sm:text-3xl">Daily overview</h2>
              <span className="text-xs text-zinc-600">Sample data · KES</span>
            </div>
            <div className="my-5 grid grid-cols-3 gap-1 rounded-2xl bg-zinc-100 p-1 sm:my-8">
              {metrics.map(({title, value}, i) => (
                <button key={title} aria-pressed={selected === i} onClick={() => select(i)}
                  className="rounded-xl py-4 text-center transition-colors aria-pressed:bg-white aria-pressed:text-orange-800 aria-pressed:shadow-sm">
                  <span className="text-[11px] sm:text-sm">{title}</span>
                  <strong className="block text-[clamp(1rem,3vw,2.2rem)] font-semibold tracking-tight">{money(orders.reduce((sum,o) => sum + value(o), 0))}</strong>
                </button>
              ))}
            </div>
            <div aria-live="polite" className="space-y-4">
              <p className="text-sm font-semibold">{active.title} by shop</p>
              {orders.map(o => (
                <div key={o.shop} className="grid grid-cols-[7rem_1fr_3.5rem] items-center gap-2 text-xs sm:grid-cols-[10rem_1fr_6rem] sm:text-base">
                  <span>{o.shop}</span>
                  <div className="h-2 rounded-full bg-zinc-100 sm:h-3">
                    <div className="h-full rounded-full bg-gradient-to-r from-orange-600 to-orange-300 motion-safe:transition-[width] motion-safe:duration-500" style={{ width: active.value(o) / 480 + '%' }} />
                  </div>
                  <span className="text-right tabular-nums">{money(active.value(o))}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
