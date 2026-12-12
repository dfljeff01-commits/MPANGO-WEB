const challenges = [
  ['Orders go missing', 'A rep leaves and takes the shop contacts and order history along.', 'Keep the shop contact and confirmed orders together so another rep can follow up.'],
  ['Messages get misread', 'A shop changes a quantity by SMS after calling. Someone packs the original amount.', 'Enter the latest quantity once and confirm it with the shop before packing.'],
  ['Cash is hard to trace', 'A driver returns with cash from several shops. Which invoices are still open?', 'Match each collection to its order. Keep credit sales separate from cash received.'],
  ['New shops are hard to reach', 'Every repeat order depends on a visit from a rep.', 'Give shops a direct way to order from your catalogue. Agree first-order terms before offering credit.'],
  ['Dispatch takes hours', 'Staff rewrite the same order for sales, packing and delivery.', 'Use confirmed orders as the packing list and mark each dispatch against the original order.'],
  ['Restocking is guesswork', 'A busy week tells you little about which products shops actually reordered.', 'Compare quantities sold by product and shop across recent orders before buying more stock.'],
];

export const AudienceSection = () => (
  <section id="audience" className="section-shell bg-slate-950 text-white">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <p className="section-kicker text-orange-300">Wholesale challenges</p>
      <h2 className="mt-5 text-4xl font-bold tracking-tight">Where does your business lose time or money?</h2>
      <p className="mt-4 text-slate-300">Choose a problem to see a practical first step with MPANGO.</p>
      <div className="mt-9 divide-y divide-white/20">
        {challenges.map(([title, problem, action], i) => (
          <details id={`issue-${i}`} key={title} open={i === 0} className="group scroll-mt-24 py-5">
            <summary className="flex cursor-pointer items-center gap-4 text-xl font-bold">
              <span className="text-sm text-orange-300">0{i+1}</span>{title}
              <span aria-hidden="true" className="ml-auto text-orange-300 group-open:rotate-45">+</span>
            </summary>
            <div className="mt-5 grid gap-4 leading-7 sm:grid-cols-2 sm:gap-12">
              <p className="text-slate-300">{problem}</p>
              <p><strong className="block text-orange-300">What to try</strong>{action}</p>
            </div>
          </details>
        ))}
      </div>
      <a href="#workflow" className="mt-8 inline-block font-bold text-orange-300 underline">Start with one shop →</a>
    </div>
  </section>
);
