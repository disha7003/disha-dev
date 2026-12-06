import { defineConfig } from 'astro/config';

// ============================================================================
// DEPLOYMENT BASE PATH (Option B: `disha-dev` repository)
// ----------------------------------------------------------------------------
// 1. During GitHub Pages preview (https://<username>.github.io/disha-dev/):
//    Keep PREVIEW_BASE = '/disha-dev'
// 2. Right before custom-domain cutover to https://disha.dev/:
//    Set PREVIEW_BASE = '' and create `public/CNAME` containing `disha.dev`
// ============================================================================
const PREVIEW_BASE = '/disha-dev';

const dest = (path) => (PREVIEW_BASE ? `${PREVIEW_BASE}${path}` : path);

export default defineConfig({
  site: 'https://disha.dev',
  base: PREVIEW_BASE || undefined,
  output: 'static',
  trailingSlash: 'ignore',
  redirects: {
    // Legacy WordPress blog post slugs (root -> /blog/<slug>/)
    '/self-launch-reimagining-myself-as-a-product': dest('/blog/self-launch-reimagining-myself-as-a-product/'),
    '/book-summary-the-dance-of-anger': dest('/blog/book-summary-the-dance-of-anger/'),
    '/the-puzzle-piece-that-doesnt-fit': dest('/blog/the-puzzle-piece-that-doesnt-fit/'),

    // Legacy WordPress art medium pages (root -> /art/<medium>/)
    '/art-gallery': dest('/art/'),
    '/tattoo': dest('/art/tattoo/'),
    '/watercolor': dest('/art/watercolor/'),
    '/acrylic': dest('/art/acrylic/'),
    '/digital': dest('/art/digital/'),
    '/stamp': dest('/art/block-print/'),
    '/etc': dest('/art/etc/'),

    // Legacy WordPress book pages (root -> /books/<section>/)
    '/books-2': dest('/books/'),
    '/review': dest('/books/reviews/'),
    '/summary': dest('/books/summaries/'),
    '/currently-writing': dest('/books/currently-writing/'),

    // Legacy WordPress newsletter & draft pages
    '/newsletter-signup': dest('/#updates'),
    '/home-html': dest('/'),
  },
});
