# disha.dev

Personal website for Disha, built with [Astro](https://astro.build/) and deployed automatically to GitHub Pages.

## Local Development

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Production build to ./dist
npm run preview  # Preview production build locally
```

## Updating Content

- **New blog post / book summary:** Add a `.md` file in `src/content/blog/` (set `isBookSummary: true` to appear under **Books → Summaries**).
- **CV PDF:** Replace both `public/disha_resume.pdf` and `public/wp-content/uploads/2025/02/disha_resume.pdf`.
- **Contact & Occasional Notes forms:** Update `SITE.forms.contactAction` (Formspree) and `SITE.forms.updatesAction` (Buttondown or Formspree) in `src/config/site.ts`.
- **Bio / Mentorship copy:** Search for `TODO:` in `src/pages/index.astro` and `src/config/site.ts`.

## Custom Domain Cutover (`disha.dev`)

When ready to switch from the `/disha-dev` GitHub Pages preview URL to `https://disha.dev`:

1. In `astro.config.mjs`, change `const PREVIEW_BASE = '/disha-dev';` to `const PREVIEW_BASE = '';`.
2. Create `public/CNAME` containing `disha.dev`.
3. Commit and push to `main`.
