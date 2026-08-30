import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What is MPANGO?',
    answer: 'MPANGO is a wholesale operations product being built to keep ordering, payment status, fulfilment progress and customer context connected in one practical workspace.',
  },
  {
    question: 'Who is it designed for?',
    answer: 'The intended users are wholesalers, distributors, retailer networks and the sales or operations teams responsible for moving orders from request to delivery.',
  },
  {
    question: 'Is MPANGO available today?',
    answer: 'Not yet. The MVP is in active development. Pilot availability, onboarding requirements and official access channels will be published when they are confirmed.',
  },
  {
    question: 'Does MPANGO process payments or provide delivery?',
    answer: 'The intended workflow keeps payment and fulfilment status attached to the order. Direct payment processing, logistics services or external integrations will only be listed after they have been validated for the relevant market.',
  },
  {
    question: 'Which countries will MPANGO support?',
    answer: 'MPANGO is being designed with East African wholesale operations in mind. Initial country coverage and market-specific capabilities will be announced as part of the MVP rollout.',
  },
  {
    question: 'How can I request early access?',
    answer: 'Pilot onboarding details will be published alongside the MVP. Until an official channel is ready, this website intentionally does not collect or pretend to submit contact details.',
  },
];

export const FaqSection = () => (
  <section id="faq" className="section-shell bg-white">
    <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20 lg:px-8">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <p className="section-kicker">Common questions</p>
        <h2 className="section-title mt-5">Clear answers, before you commit.</h2>
        <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
          The product is still taking shape, but its status and intended boundaries should never be ambiguous.
        </p>
      </div>

      <div className="divide-y divide-slate-200 border-y border-slate-200">
        {faqs.map((faq, index) => (
          <details key={faq.question} className="group" open={index === 0}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left text-lg font-extrabold tracking-tight text-slate-950 [&::-webkit-details-marker]:hidden">
              {faq.question}
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-all group-open:rotate-180 group-open:bg-orange-50 group-open:text-primary">
                <ChevronDown className="h-4 w-4" />
              </span>
            </summary>
            <p className="max-w-3xl pb-7 pr-12 leading-7 text-slate-600">{faq.answer}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);
