import { useState } from 'react';
import { Package, Milk } from 'lucide-react';

export function StockDemo() {
  const [cartons, setCartons] = useState(2);
  const [loose, setLoose] = useState(5);
  const remaining = 120 - cartons * 12 - loose;
  const sealed = Math.floor(remaining / 12);
  const bottles = remaining % 12;
  return (
    <section id="stock" className="section-shell scroll-mt-16 bg-[#f5f5f7] text-zinc-950">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="section-kicker">Stock example</p>
          <h2 className="section-title mt-4">You sell by the carton. And by the bottle.</h2>
          <p className="mt-5 text-lg leading-7 text-zinc-600">Start with 10 sealed cartons of 12 bottles each. Change the order to see what stays on the shelf.</p>
          <label className="mt-8 block font-semibold">Cartons sold <span className="float-right">{cartons}</span>
            <input type="range" min="0" max="10" value={cartons} className="h-10 w-full accent-orange-700"
              onChange={event => {
                const count = Number(event.target.value);
                setCartons(count);
                if (count === 10) setLoose(0);
              }} />
          </label>
          <label className="mt-3 block font-semibold">Loose bottles sold <span className="float-right">{loose}</span>
            <input type="range" min="0" max="11" disabled={cartons === 10} value={loose}
              className="h-10 w-full accent-orange-700" onChange={event => setLoose(Number(event.target.value))} />
          </label>
          <button className="py-2 font-semibold text-orange-800 hover:underline" onClick={() => { setCartons(2); setLoose(5); }}>Reset example</button>
        </div>
        <div className="rounded-[2rem] bg-white p-6 shadow-xl shadow-zinc-200/50 sm:p-10">
          <p className="text-sm font-medium text-zinc-600">Remaining stock</p>
          <output className="mt-2 block text-4xl font-semibold tracking-tight">{remaining} {remaining === 1 ? 'bottle' : 'bottles'}</output>
          <div className="mt-7 grid grid-cols-5 gap-2" aria-hidden="true">
            {Array.from({length: 10}, (_, i) => (
              <span key={i} className={i < sealed ? 'rounded-xl bg-orange-100 text-orange-800' : 'rounded-xl bg-zinc-100 text-zinc-300'}>
                <Package className="mx-auto my-3 w-2/3 sm:h-9" />
              </span>
            ))}
          </div>
          <p className="mt-3">{sealed} sealed {sealed === 1 ? 'carton' : 'cartons'}</p>
          <div className="mt-7 grid grid-cols-12" aria-hidden="true">
            {Array.from({length: 12}, (_, i) => <Milk key={i} className={i < bottles ? 'w-full text-orange-700' : 'w-full text-zinc-200'} />)}
          </div>
          <p className="mt-3">{bottles} loose {bottles === 1 ? 'bottle' : 'bottles'}</p>
          <p className="mt-6 border-t pt-5 text-zinc-600">120 − ({cartons} × 12) − {loose} = {remaining}</p>
        </div>
      </div>
    </section>
  );
}
