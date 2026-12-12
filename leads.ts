import { appendFile, mkdir } from 'node:fs/promises';
import { homedir } from 'node:os';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';

let minute = 0;
let count = 0;
export async function leads(req: IncomingMessage, res: ServerResponse) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  const finish = (code: number) => {
    res.statusCode = code;
    res.end(JSON.stringify({ saved: code === 201 }));
  };
  if (req.method !== 'POST' || req.headers['sec-fetch-site'] !== 'same-origin'
    || req.headers['content-type'] !== 'application/json') return finish(403);
  const now = Math.floor(Date.now() / 60000);
  if (minute !== now) { minute = now; count = 0; }
  if (++count > 20) return finish(429);
  let raw = '';
  req.setEncoding('utf8');
  try {
    for await (const part of req) {
      raw += part;
      if (raw.length > 2048) return finish(413);
    }
    const { name, contact } = JSON.parse(raw);
    if (typeof name !== 'string' || !name.trim() || name.length > 80 ||
      typeof contact !== 'string' || contact.length > 120 ||
      !/^(?:[^\s@]+@[^\s@]+\.[^\s@]+|\+?\d{7,15})$/.test(contact)) return finish(400);
    const dir = process.env.MPANGO_LEAD_DIR || path.join(homedir(), '.mpango-leads');
    await mkdir(dir, { recursive: true, mode: 0o700 });
    const entry = { created: new Date().toISOString(), name: name.trim(), contact };
    await appendFile(path.join(dir, 'trials.jsonl'), JSON.stringify(entry) + '\n', { mode: 0o600 });
    finish(201);
  } catch (error) { finish(error instanceof SyntaxError ? 400 : 503); }
}
