import type { APIRoute } from 'astro';
import { SITE } from '../../config/site';

export const GET: APIRoute = () => {
  const card = {
    schema: 'https://disha.dev/.well-known/agent.json',
    name: SITE.name,
    description:
      'Personal site of Disha — Applied AI Scientist, ICF-Certified Executive Coach, watercolor & block-print artist, and reader.',
    url: SITE.url,
    documentationUrl: `${SITE.url}/agent/`,
    llmsTxt: `${SITE.url}/llms.txt`,
    llmsFullTxt: `${SITE.url}/llms-full.txt`,
    capabilities: {
      webmcp: true,
      staticJsonApi: true,
      llmsTxt: true,
    },
    tools: [
      {
        name: 'get_profile',
        description: 'Get Disha bio, highlights, contact info, and links.',
        method: 'GET',
        endpoint: `${SITE.url}/api/profile.json`,
      },
      {
        name: 'get_coaching',
        description:
          'Get 1:1 coaching philosophy, mentoring distinction, booking calendars, metrics, and workshop slides.',
        method: 'GET',
        endpoint: `${SITE.url}/api/coaching.json`,
      },
      {
        name: 'list_writing',
        description: 'List essays and Substack posts with full Markdown bodies.',
        method: 'GET',
        endpoint: `${SITE.url}/api/writing.json`,
      },
      {
        name: 'get_bookshelf',
        description:
          'Get live Goodreads Currently Reading shelf, book summaries, and narrative fiction manuscript info.',
        method: 'GET',
        endpoint: `${SITE.url}/api/books.json`,
      },
      {
        name: 'list_art',
        description: 'Browse Disha art mediums and 74 original works.',
        method: 'GET',
        endpoint: `${SITE.url}/api/art.json`,
      },
    ],
  };

  return new Response(JSON.stringify(card, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
