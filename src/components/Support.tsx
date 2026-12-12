import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Send } from 'lucide-react';
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription, DialogClose } from '@/components/ui/dialog';

const topics = [
  { label: 'Rep handover', match: /\b(rep|reps|quit|handover|missing|lost|leaves)\b/i,
    answer: 'Keep the shop contact, last order and open balance together. Ask the next rep to confirm the next delivery with the shop.', target: 'trial', link: 'Request a free trial' },
  { label: 'Unpaid orders', match: /cash|credit|debt|unpaid|paid|owes?|payment|balance|invoice|collection/i,
    answer: 'Match each collection to its order number. For partial payments, record the amount received and assign someone to follow up on the balance. I cannot access real accounts.', target: 'trial', link: 'Request a free trial' },
  { label: 'Split packs', match: /split|carton|bottle|stock|pack size/i,
    answer: 'Start with 10 cartons of 12 bottles. Sell two cartons and five bottles. You have seven sealed cartons and seven loose bottles left.', target: 'trial', link: 'Request a free trial' },
  { label: 'Dispatch', match: /dispatch|warehouse|packing|delivery/i,
    answer: 'Check the shop and packed quantity against the confirmed order. If the record is missing, check with the office before releasing goods.', target: 'trial', link: 'Request a free trial' },
  { label: 'Workload', match: /copy|manual|hours?|minutes?|time|workload/i,
    answer: 'Multiply orders per day by minutes spent copying each order and days worked. Divide by 60 for monthly hours.', target: 'trial', link: 'Request a free trial' },
];
const local = [
  ['Makabidhiano', 'Hifadhi mawasiliano ya duka, oda ya mwisho na salio. Mwombe mwakilishi mpya athibitishe tarehe ya kupeleka bidhaa.', /mwakilishi|muuzaji/],
  ['Madeni', 'Linganisha kila malipo na nambari ya oda. Andika kiasi kilicholipwa na ufuatilie salio.', /deni|madeni|malipo|pesa/],
  ['Katoni na chupa', 'Una katoni 10 za chupa 12 kila moja. Ukiuza katoni 2 na chupa 5, unabakiwa na katoni 7 na chupa 7.', /katoni|chupa/],
  ['Usafirishaji', 'Hakikisha duka na idadi ya bidhaa zinalingana na oda kabla ya kutoa bidhaa.', /ghala|usafiri/],
  ['Muda', 'Zidisha oda za kila siku kwa dakika za kunakili kila oda na siku za kazi. Gawa kwa 60 kupata saa.', /muda|saa/],
] as const;

const unknown = { answer: 'I don’t have a verified answer for that. Choose a topic below or request a trial.', target: 'trial', link: 'Request a free trial' };

export function Support() {
  const [sw, setSw] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [ai, setAi] = useState(false);
  const [busy, setBusy] = useState(false);
  const [follow, setFollow] = useState(false);
  useEffect(() => {
    fetch('/api/advisor').then(r => r.json()).then(data => setEnabled(data.enabled === true)).catch(() => {});
  }, []);
  const [draft, setDraft] = useState('');
  const [history, setHistory] = useState<{ question: string; reply: typeof unknown }[]>([]);
  const log = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [history]);

  async function ask(question: string) {
    if (!question || busy) return;
    setDraft('');
    const trial = /trial|free|register|sign up|jaribio|jisajili/i.test(question);
    const restricted = trial || /integrat|sync|import|messaging|pricing|price|cost|m-?pesa|integrat|register|contact us|refund|bei|jisajili/i.test(question);
    const index = restricted ? -1 : topics.findIndex((topic, i) =>
      topic.match.test(question) || question === local[i][0] || local[i][2].test(question.toLowerCase()));
    const channel = follow && !restricted && /phone|call|simu|direct|moja kwa moja/i.test(question);
    const topic = topics[channel ? 0 : index];
    const prompt = sw ? 'Oda huingia kwa simu ya mwakilishi au moja kwa moja ofisini?' : 'Do orders go to a rep’s phone or directly to your office?';
    let answer = sw ? (local[index]?.[1] ?? 'Sina jibu la uhakika. Chagua mada hapa chini.') : (topic ?? unknown).answer;
    if (channel) {
      answer = /direct|office|ofisini|moja kwa moja/i.test(question)
        ? (sw ? 'Ipe kila oda nambari na ulinganishe na orodha ya ghala kila jioni.' : 'Give each incoming order a reference. At closing, compare those references with the warehouse release list.')
        : (sw ? 'Mwombe mwakilishi aandike oda kabla ya kutoa bidhaa. Duka lithibitishe nambari ya oda na ofisi.' : 'Ask the rep to log the order before stock leaves. Have the shop confirm the reference with your office so another rep can follow up.');
    } else if (index === 0) answer += ' ' + prompt;
    let guided = true;
    if (/what is mpango|what does mpango|mpango ni nini/i.test(question)) answer = sw ? 'MPANGO ni programu ya kusaidia wauzaji wa jumla kusimamia oda, bidhaa na malipo ya wateja.' : 'MPANGO is software for wholesalers. Record shop orders, check stock and track unpaid balances.';
    if (trial) answer = sw ? 'Jaza fomu ya majaribio ya bure. Tutawasiliana nawe ili kukusaidia kuanza.' : 'Try MPANGO for free. Leave your name and phone number or email in the form and our team will help you get started.';
    if (ai && !restricted) {
      setBusy(true);
      try {
        const response = await fetch('/api/advisor', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          signal: AbortSignal.timeout(12000),
          body: JSON.stringify({ sw, questions: [...history.slice(-4).map(h => h.question), question] }),
        });
        if (!response.ok) throw Error();
        const data = await response.json();
        if (!data.answer) throw Error();
        answer = 'AI · ' + data.answer;
        guided = false;
      } catch {
        answer = (sw ? 'AI haipatikani. ' : 'AI unavailable. Local guide · ') + answer;
      } finally { setBusy(false); }
    }
    setFollow(guided && index === 0 && !channel);
    const reply = { ...(topic ?? unknown), answer, ...(sw && { link: 'Omba jaribio bila malipo' }) };
    setHistory(previous => [...previous.slice(-19), { question, reply }]);
  }

  return (
    <Dialog>
      <DialogTrigger aria-label="Ask MPANGO" className="fixed bottom-5 right-4 z-40 flex h-14 items-center gap-2 rounded-full border-2 border-white bg-zinc-950 px-4 font-medium text-white shadow-lg hover:bg-zinc-700">
        <MessageCircle /><span className="hidden sm:inline">Ask MPANGO</span>
      </DialogTrigger>
      <DialogContent className="bottom-3 left-auto right-3 top-auto flex h-[min(550px,calc(100dvh-1.5rem))] w-[min(390px,calc(100vw-1.5rem))] translate-x-0 translate-y-0 flex-col gap-0 overflow-hidden rounded-3xl bg-white p-0 text-slate-950 sm:rounded-3xl" onOpenAutoFocus={event => {
        event.preventDefault();
        log.current?.focus();
        if (log.current) log.current.scrollTop = log.current.scrollHeight;
      }}>
        <div className="bg-orange-100 p-4">
          <DialogTitle>Ask MPANGO</DialogTitle>
          <DialogDescription className="mt-1 text-slate-700">{sw ? 'Mwongozo wa biashara' : 'Wholesale guide'}
            <button disabled={busy} className="ml-3 underline" onClick={() => { setSw(!sw); setFollow(false); }}>{sw ? 'English' : 'Kiswahili'}</button></DialogDescription>
          {enabled && <label className="block text-xs mt-2"><input type="checkbox" checked={ai} disabled={busy} onChange={() => { setAi(!ai); setHistory([]); setFollow(false); }} /> {sw ? 'Tumia AI. Maswali 5 ya mwisho yatatumwa kwa mtoa huduma. Kubadili hufuta gumzo.' : 'Use AI. Sends up to 5 recent questions to the provider. Switching clears chat.'}</label>}
        </div>
        <div role="log" aria-label="Conversation" tabIndex={-1} ref={log} className="min-h-0 flex-1 space-y-4 overflow-y-auto break-words p-4 text-sm leading-6">
          <p>{sw ? 'Ninawezaje kusaidia? Usitume taarifa binafsi au za malipo.' : 'How can I help? Leave out customer and payment details.'}</p>
          {history.map(({question, reply}, index) => (
            <div key={index}>
              <p className="mb-2 ml-auto w-fit max-w-[90%] rounded-xl bg-slate-950 px-4 py-2 text-white">{question}</p>
              <p>{reply.answer}</p>
              <DialogClose asChild><a href={'#' + reply.target} className="font-bold text-orange-800 underline">{reply.link} →</a></DialogClose>
            </div>
          ))}
        </div>
        <div className="flex max-h-[25%] shrink-0 flex-wrap gap-2 overflow-y-auto px-4 py-2">
          {(follow ? (sw ? ['Simu', 'Moja kwa moja'] : ['Rep’s phone', 'Direct to office']) : []).map(q => <button key={q} disabled={busy} className="rounded-xl bg-orange-100 px-3 py-2 text-sm" onClick={() => ask(q)}>{q}</button>)}
          {topics.map((topic, i) => <button disabled={busy} key={topic.label} onClick={() => ask(sw ? local[i][0] : topic.label)} className="rounded-xl border border-orange-200 px-3 py-2 text-sm text-orange-900 hover:bg-orange-50">{sw ? local[i][0] : topic.label}</button>)}
        </div>
        <form className="flex gap-2 p-4" onSubmit={event => { event.preventDefault(); ask(draft.trim()); }}>
          <input aria-label="Your question" disabled={busy} placeholder={busy ? '…' : sw ? 'Uliza swali' : 'Ask a question'} maxLength={300} autoComplete="off" className="min-w-0 flex-1 rounded-xl border px-3" value={draft} onChange={event => setDraft(event.target.value)} />
          <button disabled={busy || !draft.trim()} aria-label="Send" className="rounded-xl bg-orange-500 p-3 disabled:opacity-50"><Send size={20} /></button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
