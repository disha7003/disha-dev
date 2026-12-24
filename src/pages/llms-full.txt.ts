import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../config/site';
import { ART_MEDIUMS } from '../data/art';
import { getSubstackPosts } from '../data/substack';
import { getCurrentlyReadingBooks } from '../data/goodreads';

export const GET: APIRoute = async () => {
  const localPosts = (await getCollection('blog')).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );
  const substackPosts = await getSubstackPosts();
  const currentlyReading = await getCurrentlyReadingBooks();

  const sections: string[] = [
    `# ${SITE.name} — Full Site Markdown (${SITE.url})`,
    '',
    'Hi! I’m Disha, an engineer and a lifelong learner. When I’m not working, you can usually find me somewhere between helping people grow, painting watercolors, reading on my Kindle, brewing coffee, and walking my pup Yumi.',
    '',
    '## Background & Metrics',
    '- 15+ years in AI & Data Science · 10+ years at Amazon (Sr. Applied Scientist) · 2 US Patents',
    ...SITE.metrics.map((m) => `- ${m.label}: ${m.value} ${m.unit}`),
    '',
    '## 1:1 Coaching & Mentoring',
    '- Coaching is a reflective, question-led space for engineers, scientists, and professionals navigating perfectionism, self-doubt, transitions, or boundaries.',
    `- Book one-time coaching: ${SITE.links.coachingOneTimeUrl}`,
    `- Mentoring (advice, interview prep, career guidance via ADPList): ${SITE.links.mentorship}`,
    `- Peer coaching (for fellow coaches): ${SITE.links.coachingPeerUrl}`,
    '- Past ADPList Group Sessions:',
    '  - Learn How to Say "I Don\'t Know": https://docs.google.com/presentation/d/1Gdz3KLRf4RepILiU1mZaFeGo4vWz_GRQ/edit?usp=sharing',
    '  - BYOR: Resume Review: https://docs.google.com/presentation/d/1RepbEjoqKG0xdLddjGV0d7BUxmeXRArN5UhVAcBMcGs/edit?usp=sharing',
    '',
    '## Books',
    '### Currently Reading (Goodreads)',
    ...currentlyReading.map((b) => `- ${b.title} by ${b.author} (${b.reviewUrl})`),
    '### Currently Writing',
    `- Narrative fiction manuscript about friendship, self-acceptance, and learning that being average is okay. (${SITE.url}/books/currently-writing/)`,
    '',
    '## Art',
    ...ART_MEDIUMS.map(
      (m) => `- ${m.label} (${m.artworks.length} pieces): ${m.description} (${SITE.url}/art/${m.slug}/)`
    ),
    '',
    '## Substack Essays',
    ...substackPosts.map(
      (p) => `- [${p.title}](${p.url}) (${p.pubDate.toISOString().slice(0, 10)}): ${p.description}`
    ),
    '',
    '---',
    '',
    '## Full Essays',
  ];

  for (const post of localPosts) {
    sections.push('');
    sections.push(`### ${post.data.title}`);
    sections.push(`URL: ${SITE.url}/blog/${post.id}/`);
    sections.push(`Date: ${post.data.pubDate.toISOString().slice(0, 10)} · Category: ${post.data.category}`);
    sections.push('');
    sections.push((post.body || '').trim());
    sections.push('');
    sections.push('---');
  }

  return new Response(sections.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
