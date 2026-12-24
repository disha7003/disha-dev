import type { APIRoute } from 'astro';
import { SITE } from '../../config/site';
import { getCurrentlyReadingBooks } from '../../data/goodreads';

export const GET: APIRoute = async () => {
  const currentlyReading = await getCurrentlyReadingBooks();

  const payload = {
    url: `${SITE.url}/books/`,
    goodreads_profile: SITE.links.goodreads,
    currently_reading: currentlyReading.map((b) => ({
      title: b.title,
      author: b.author,
      cover_url: b.coverUrl,
      goodreads_url: b.reviewUrl,
    })),
    summaries: [
      {
        title: 'The Dance of Anger',
        author: 'Harriet Lerner',
        url: `${SITE.url}/blog/book-summary-the-dance-of-anger/`,
      },
    ],
    currently_writing: {
      genre: 'Narrative Fiction',
      premise: 'Two friends on a self-discovery journey to learn that being average is okay.',
      themes: ['self-acceptance', 'friendship', 'journaling', 'mental health'],
      status: 'Seeking beta readers and editors',
      url: `${SITE.url}/books/currently-writing/`,
    },
  };

  return new Response(JSON.stringify(payload, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
