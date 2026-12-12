import type { IncomingMessage, ServerResponse } from 'node:http';

let minute = 0;
let requests = 0;

export async function advisor(req: IncomingMessage, res: ServerResponse) {
  const { ADVISOR_URL: url, ADVISOR_KEY: key, ADVISOR_MODEL: model } = process.env;
  const enabled = Boolean(url?.startsWith('https://') && key && model);
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  const send = (status: number, data = {}) => {
    res.statusCode = status;
    res.end(JSON.stringify(data));
  };
  if (req.method === 'GET') return send(200, { enabled });
  if (!enabled || !url) return send(503);
  if (req.method !== 'POST' || req.headers['content-type'] !== 'application/json'
    || req.headers['sec-fetch-site'] !== 'same-origin') return send(403);
  const now = Math.floor(Date.now() / 60000);
  if (minute !== now) { minute = now; requests = 0; }
  if (++requests > 20) return send(429);
  let body = '';
  req.setEncoding('utf8');
  try {
    for await (const chunk of req) {
      body += chunk;
      if (body.length > 4000) return send(413);
    }
    const { questions, sw } = JSON.parse(body);
    if (!Array.isArray(questions) || !questions.length || questions.length > 5 ||
      questions.some(q => typeof q !== 'string' || q.length > 300)) return send(400);
    const system = `You guide East African wholesalers on the MPANGO website. Reply in ${sw ? 'Swahili' : 'English'} in up to 70 words. Answer the latest user question using prior questions for context. Offer a concrete action and one relevant follow-up. The site offers free trial requests via a contact form. Do not specify trial duration or promise permanent free access. Focus on customers, orders, stock and payments. No verified paid pricing, launch dates, integrations, contacts or registration. Never invent capabilities or claim to access accounts, process payments or book meetings. No links, contact details, or requests for personal information. Decline unrelated tasks.`;
    const response = await fetch(url, {
      method: 'POST', redirect: 'error', signal: AbortSignal.timeout(10000),
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, max_tokens: 220, messages: [
        { role: 'system', content: system },
        ...questions.map(content => ({ role: 'user', content })),
      ] }),
    });
    if (!response.ok) return send(502);
    const data = await response.json() as { choices?: { message?: { content?: unknown } }[] };
    const answer = data.choices?.[0]?.message?.content;
    if (typeof answer !== 'string' || !answer.trim()) return send(502);
    send(200, { answer: answer.slice(0, 1200) });
  } catch { send(502); }
}
