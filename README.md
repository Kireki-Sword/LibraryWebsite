# Inkwell — Next.js conversion

This folder is a Next.js App Router conversion of the supplied vanilla Inkwell project. Static HTML was converted to typed JSX and separated into route/section components. The exact CSS and the high-risk GSAP/Supabase controllers are retained behind two small client compatibility components so the supplied desktop states, interactions, responsive rules, and reduced-motion behavior remain tied to the original source of truth.

## Routes

- `/`
- `/search`
- `/detail?id=<catalogue-id>`
- `/auth?mode=login|signup|forgot`
- `/reset-password`
- `/library` and `/social` (clearly marked previews because the supplied pages contained navigation only)

Legacy `.html`, login, and signup URLs redirect to these App Router routes.

## Run locally

```bash
npm install
npm run lint
npm run typecheck
npm run build
npm run dev
```

The home journey and catalogue/auth data require access to the external GSAP, Supabase, Google Fonts, and Tabler Icons resources used by the original project.

## Documentation

- `docs/source-analysis.md`
- `docs/conversion-plan.md`
- `docs/behavior-mapping.md`
- `docs/visual-verification.md`
- `docs/audit.md`
- `docs/validation.md`
