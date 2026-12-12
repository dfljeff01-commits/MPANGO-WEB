import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Can MPANGO prevent a rep from diverting an order?',
    answer: 'A private message stays invisible until someone records it. Ask shops to order directly through the business and have warehouse staff check each release against a confirmed order. The demo shows that process. It cannot guarantee that every sale is recorded.',
  },
  {
    question: 'Can my customers keep using WhatsApp?',
    answer: 'In the example, your team enters phone, SMS or WhatsApp requests manually. The demo does not read private messages or import chats.',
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
    answer: 'Pilot registration is not open yet. Check this page for participating countries and sign-up instructions.',
  },
];

export const FaqSection = () => (
  <section id="faq" className="section-shell bg-white">
    <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20 lg:px-8">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <p className="section-kicker">Common questions</p>
        <h2 className="section-title mt-5">Using MPANGO in your business</h2>
        <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
          The sample order uses fictional data. Exploring it won’t place an order or transfer money.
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
