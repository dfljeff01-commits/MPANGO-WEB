import { useState } from 'react';

const inputs = [
  { label: 'Orders per day', max: 500, initial: 50 },
  { label: 'Minutes spent copying each order', max: 30, initial: 3 },
  { label: 'Working days per month', max: 31, initial: 26 },
];

export const LaunchSection = () => {
  const [values, setValues] = useState(inputs.map(field => field.initial));
  const hours = values.reduce((total, value) => total * value, 1) / 60;
  return (
    <section id="calculator" className="scroll-mt-20 bg-orange-100 py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-orange-900">Your workload calculator</p>
          <h2 className="section-title mt-4">How much time goes into copying orders?</h2>
          <p className="mt-5 leading-7">Think about the time spent moving details from an order slip to a ledger, then to a packing list. Adjust the example to match your day.</p>
          <div className="mt-8 grid gap-4">
            {inputs.map(({ label, max }, i) => (
              <label key={label} className="font-semibold">
                <span className="flex justify-between gap-3">{label}<b>{values[i]}</b></span>
                <input className="h-8 w-full cursor-pointer accent-orange-700" type="range" min={0} max={max} value={values[i]}
                  onChange={event => setValues(values.map((v, j) => i === j ? Number(event.target.value) : v))} />
              </label>
            ))}
          </div>
        </div>
        <div className="rounded-3xl bg-slate-950 p-7 text-white sm:p-12">
          <output className="block">
            <strong className="block text-6xl tracking-tight text-orange-300 sm:text-7xl">{Number(hours.toFixed(2))} hrs</strong>
            <span className="mt-2 block text-xl">of manual work per month</span>
            <span className="mt-6 flex flex-wrap gap-1" aria-hidden="true">
              {Array.from({ length: 24 }, (_, i) => (
                <span key={i} className="h-6 flex-1 bg-slate-700">
                  <span className="block h-full bg-orange-400" style={{ width: Math.min(100, Math.max(0, (hours / 8 - i) * 100)) + '%' }} />
                </span>
              ))}
            </span>
            <span className="mt-2 block text-sm text-slate-300">{(hours / 8).toFixed(1)} eight-hour shifts · Chart shows the first 24</span>
          </output>
          <p className="mt-6 border-t border-white/20 pt-6 leading-7">This estimates current effort. To measure potential savings, time one order with your usual process and again using a single record for sales and packing.</p>
          <a className="mt-6 inline-block font-bold text-orange-300 underline" href="#example">Try the order demo →</a>
        </div>
      </div>
    </section>
  );
};
