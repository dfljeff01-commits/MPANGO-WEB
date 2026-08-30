# MPANGO website

Professional MVP website for MPANGO, a connected operating workspace being developed for East Africa's wholesale networks.

## Product status

The site intentionally presents MPANGO as an MVP in active development. Until launch details are confirmed, do not add fabricated customer names, performance figures, contact details, integrations or market coverage claims.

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

- Hero and illustrative product workspace
- Platform capability overview
- Role-specific value for wholesalers, retailers and operations teams
- Four-step wholesale workflow
- Product FAQ and explicit MVP boundaries
- Current MVP status

All primary calls to action navigate to real sections on the page. There is no simulated contact submission or placeholder login flow.

## Content and assets

Public deployment assets live in `public/`. Older draft images and the previous combined code snapshot are retained in `design-assets/` for reference, but they are not copied into the production build.

## Deployment

Deploy the contents of `dist/` behind HTTPS. Configure the hosting layer to:

- redirect HTTP and `www` traffic to `https://mpango.xyz/`;
- serve hashed assets with long-lived immutable caching;
- serve `index.html` without long-lived caching;
- add standard security headers such as HSTS, CSP, `X-Content-Type-Options`, and `Referrer-Policy`.
