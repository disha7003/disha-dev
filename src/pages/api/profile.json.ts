import type { APIRoute } from 'astro';
import { SITE } from '../../config/site';

export const GET: APIRoute = () => {
  const payload = {
    name: SITE.name,
    url: SITE.url,
    role: 'Applied AI Scientist & ICF-Certified Executive Coach',
    bio: "Hi! I'm Disha, an engineer and a lifelong learner. When I'm not working, you can usually find me somewhere between helping people grow, painting watercolors, reading on my Kindle, brewing coffee, and walking my pup Yumi.",
    highlights: [
      '15+ years in AI & Data Science',
      '10+ years at Amazon (Sr. Applied Scientist)',
      '2 US Patents',
      '100+ mentoring and coaching sessions',
    ],
    contact: {
      email: SITE.email,
      linkedin: SITE.links.linkedin,
      instagram: SITE.links.instagram,
      substack: SITE.links.substack,
      goodreads: SITE.links.goodreads,
      adplist: SITE.links.mentorship,
      cv: `${SITE.url}${SITE.links.cv}`,
    },
    endpoints: {
      agent_card: `${SITE.url}/.well-known/agent.json`,
      llms_txt: `${SITE.url}/llms.txt`,
      llms_full_txt: `${SITE.url}/llms-full.txt`,
      profile: `${SITE.url}/api/profile.json`,
      coaching: `${SITE.url}/api/coaching.json`,
      writing: `${SITE.url}/api/writing.json`,
      books: `${SITE.url}/api/books.json`,
      art: `${SITE.url}/api/art.json`,
    },
  };

  return new Response(JSON.stringify(payload, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
