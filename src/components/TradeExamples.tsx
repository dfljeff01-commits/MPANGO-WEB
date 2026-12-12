import { useState } from 'react';
import { ArrowRight, Check, CheckCircle2, Minus, Plus, ReceiptText } from 'lucide-react';

const format = (amount: number) => 'KES ' + amount.toLocaleString('en-US');

export function BalanceReceipt() {
  const [paid, setPaid] = useState(false);
  const received = paid ? 12000 : 8000;
  return (
    <div className="receipt-stage">
      <div className="receipt">
        <div className="flex items-center justify-between gap-2 text-sm font-bold">
          <ReceiptText size={22}/> <span>Hilltop Stores</span> <span className="ml-auto">#0142</span>
        </div>
        <dl className="mt-5">
          <div><dt>6 cartons of oil</dt><dd>KES 12,000</dd></div>
          <div><dt>Paid</dt><dd>{format(received)}</dd></div>
          <div className="receipt-total" aria-live="polite"><dt>Balance</dt><dd>{format(12000 - received)}</dd></div>
        </dl>
        <button className="demo-action" onClick={() => setPaid(!paid)}>
          {paid ? 'Reset example' : 'Try adding a KES 4,000 payment'} <ArrowRight size={16}/>
        </button>
        <p className="mt-3 text-center text-xs text-zinc-600">Example only · No money moves</p>
      </div>
    </div>
  );
}

function Carton({ sold }: { sold: boolean }) {
  return (
    <svg viewBox="0 0 60 64" aria-hidden="true" className={sold ? 'sold-box' : ''}>
      <path d="M3 16 30 2 57 16 30 31Z" fill="#ffd59a"/>
      <path d="M3 16 30 31 30 62 3 47Z" fill="#f5a356"/>
      <path d="M57 16 30 31 30 62 57 47Z" fill="#c86123"/>
      <path d="m14 10 6-3 27 15v11l-6 3V25Z" fill="#fff3ca"/>
      <path d="m9 35 11 6v8L9 43Z" fill="#fff8ed"/>
    </svg>
  );
}

type ShelfProps = { quantity: number; setQuantity: (value: number) => void };

export function StockShelf({quantity, setQuantity}: ShelfProps) {
  return (
    <div className="shelf">
      <div className="flex items-center justify-between gap-2 font-semibold">
        <span>Cooking oil</span><span className="text-sm">14 cartons in stock</span>
      </div>
      <div className="my-6 grid grid-cols-7 gap-1" aria-hidden="true">
        {Array.from({length: 14}, (_, i) => <Carton key={i} sold={i >= 14 - quantity}/>)}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="counter">
          <button aria-label="Order one fewer carton" disabled={quantity === 1} onClick={() => setQuantity(quantity - 1)}><Minus size={17}/></button>
          <strong>{quantity} to sell</strong>
          <button aria-label="Order one more carton" disabled={quantity === 14} onClick={() => setQuantity(quantity + 1)}><Plus size={17}/></button>
        </div>
        <output className="text-lg font-bold">{14 - quantity} left</output>
      </div>
    </div>
  );
}

const collections = [['Hilltop Stores', 8000], ['Market Road', 3500]] as const;

export function CashSheet() {
  const [checked, setChecked] = useState([false, false]);
  const total = collections.reduce((sum, [,amount], i) => sum + (checked[i] ? amount : 0), 0);
  return (
    <div className="cash-sheet">
      <p className="mb-4 text-sm font-bold">Sample cash run · Check each receipt</p>
      {collections.map(([shop,amount],i) => (
        <label key={shop} className="flex cursor-pointer items-center gap-3 border-t py-4">
          <input type="checkbox" className="h-5 w-5 accent-teal-900" checked={checked[i]}
            onChange={() => setChecked(checked.map((value,j) => i === j ? !value : value))} />
          <span>{shop}</span><strong className="ml-auto">{format(amount)}</strong>
        </label>
      ))}
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#e5e9e5]">
        <div className="h-full bg-[#16816a]" style={{width: total / 11500 * 100 + '%'}}/>
      </div>
      <output className="mt-4 flex flex-wrap items-center gap-2 text-lg font-bold">
        {total === 11500 ? <><CheckCircle2 size={20}/> Both receipts checked</> : <><Check size={20}/> {format(11500 - total)} left to check</>}
      </output>
    </div>
  );
}
