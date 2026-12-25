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
  const totalArtworks = ART_MEDIUMS.reduce((sum, m) => sum + m.artworks.length, 0);

  const lines: string[] = [
    `# ${SITE.name}`,
    '',
    `> Engineer, Applied AI Scientist, ICF-Certified Executive Coach, watercolor & block-print artist, and reader. Personal site at ${SITE.url}.`,
    '',
    '## Key Pages',
    `- [Home](${SITE.url}/): Bio, recent writing, newsletter signup, studio preview.`,
    `- [1:1 Coaching](${SITE.url}/coaching/): Reflective 1:1 coaching, ADPList mentoring context, past group sessions, and peer coaching.`,
    `- [Writing](${SITE.url}/blog/): Essays on career, mentoring, self-leadership, book summaries, and Substack links.`,
    `- [Books](${SITE.url}/books/): Interactive bookshelf synced with Goodreads Currently Reading, book summaries, and current fiction manuscript.`,
    `- [Art](${SITE.url}/art/): ${totalArtworks} works across ${ART_MEDIUMS.length} mediums (${ART_MEDIUMS.map((m) => m.label).join(', ')}).`,
    `- [Contact](${SITE.url}/contact/): Email (${SITE.email}) and links.`,
    `- [CV / Resume](${SITE.url}${SITE.links.cv}): Updated PDF resume.`,
    `- [Full Markdown Export](${SITE.url}/llms-full.txt): Complete text of Disha's profile, coaching details, and essays.`,
    '',
    '## Coaching & Mentoring',
    ...SITE.metrics.map((m) => `- ${m.label}: ${m.value} ${m.unit}`),
    `- 1:1 Coaching booking: ${SITE.links.coachingOneTimeUrl}`,
    `- 1:1 Mentoring (ADPList): ${SITE.links.mentorship}`,
    `- Peer Coaching: ${SITE.links.coachingPeerUrl}`,
    '',
    '## Writing',
    ...localPosts.map(
      (p) =>
        `- [${p.data.title}](${SITE.url}/blog/${p.id}/) (${p.data.pubDate.toISOString().slice(0, 10)}): ${p.data.description}`
    ),
    ...substackPosts.map(
      (p) =>
        `- [${p.title}](${p.url}) (Substack, ${p.pubDate.toISOString().slice(0, 10)}): ${p.description}`
    ),
    '',
    '## Currently Reading (Goodreads)',
    ...currentlyReading.map((b) => `- ${b.title} — ${b.author} (${b.reviewUrl})`),
    '',
    '## Links',
    `- Email: ${SITE.email}`,
    `- LinkedIn: ${SITE.links.linkedin}`,
    `- Instagram: ${SITE.links.instagram}`,
    `- Substack: ${SITE.links.substack}`,
    `- Goodreads: ${SITE.links.goodreads}`,
    `- ADPList: ${SITE.links.mentorship}`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
