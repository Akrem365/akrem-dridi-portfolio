# Akrem Dridi — Portfolio

Bilingual (EN/FR) portfolio site built with Next.js and Tailwind CSS, deployed on Vercel.

- `/en` and `/fr` are separate, statically generated routes with `hreflang` alternates; `/` redirects by saved choice or `Accept-Language`.
- All copy lives in `src/content/en.ts` and `src/content/fr.ts`; shared project data in `src/content/projects.ts`.
- Links, email and CV paths are configured in `src/lib/site.ts`.

```bash
npm install
npm run dev    # http://localhost:3000
npm run build
```
