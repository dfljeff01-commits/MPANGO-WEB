# MPANGO website

English-language site for East African wholesalers, with English and Swahili support.

## Product status

The shop names, orders, stock and payments in the tour are illustrative. The exercises use browser state only and never access the ERP or transfer money. Images are illustrative, not endorsements. Avoid unverified integrations, pricing and trial durations.

## Technology

- Vite
- React and TypeScript
- Tailwind CSS
- shadcn/ui primitives
- Lucide icons

## Local development

```sh
npm install
npm run dev
```

The development server runs at `http://localhost:8080` by default.

## Quality checks

```sh
npm run lint
npm run typecheck
npm run build
npm audit --omit=dev
```

The production build is written to `dist/`.

## Page structure

- A repeat order with an unpaid balance
- Ten scenarios across orders, warehouse operations and closing the day
- Three local exercises for payment, stock and cash reconciliation
- FAQ, trial request and bilingual support

The product tour uses native vertical scrolling and respects reduced motion. The navigator supports direct links to all scenarios, including `#balance`, `#warehouse` and `#closing`.

## Content and assets

Public deployment assets live in `public/`. Older draft images and the previous combined code snapshot are retained in `design-assets/` for reference, but they are not copied into the production build.

## Deployment

The local Vite dev and preview servers mount `/api/trial` and `/api/advisor`. Local trial requests write to `trials.jsonl` in `MPANGO_LEAD_DIR` or the server account's .mpango-leads directory. Keep this file outside the web root and restrict access. The static build alone has no lead storage or notification service. Before going live, provide production handlers and confirm delivery to the team. The advisor falls back to local answers when no model endpoint is configured.

Serve `dist/` behind HTTPS. Configure the hosting layer to:

- redirect HTTP and `www` traffic to `https://mpango.xyz/`;
- serve hashed assets with long-lived immutable caching;
- serve `index.html` without long-lived caching;
- add standard security headers such as HSTS, CSP, `X-Content-Type-Options`, and `Referrer-Policy`.
