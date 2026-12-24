import type { APIRoute } from 'astro';
import { SITE } from '../../config/site';

export const GET: APIRoute = () => {
  const payload = {
    url: `${SITE.url}/coaching/`,
    summary:
      'Reflective, question-led 1:1 coaching for engineers, scientists, and thoughtful professionals moving from perfectionism, self-doubt, or feeling stuck to grounded self-leadership.',
    distinction: {
      coaching:
        'Reflective, question-led space focused on building your own clarity, confidence, boundaries, and next steps.',
      mentoring:
        'Direct advice, interview prep, and career lessons from 16 years in tech & AI, hosted via ADPList.',
    },
    metrics: SITE.metrics.map(({ label, value, unit }) => ({ label, value, unit })),
    booking: {
      one_time_coaching: SITE.links.coachingOneTimeUrl,
      mentoring_adplist: SITE.links.mentorship,
      peer_coaching: SITE.links.coachingPeerUrl,
    },
    past_group_sessions: [
      {
        title: 'Learn How to Say "I Don\'t Know"',
        host: 'ADPList',
        slides_url:
          'https://docs.google.com/presentation/d/1Gdz3KLRf4RepILiU1mZaFeGo4vWz_GRQ/edit?usp=sharing',
      },
      {
        title: 'BYOR: Resume Review',
        host: 'ADPList',
        slides_url:
          'https://docs.google.com/presentation/d/1RepbEjoqKG0xdLddjGV0d7BUxmeXRArN5UhVAcBMcGs/edit?usp=sharing',
      },
    ],
    testimonials: [
      {
        author: 'Patrick Amadeus',
        role: 'PhD Student at MBZUAI',
        quote:
          "Disha's genuine desire to help, her way of understanding and feel people's struggle, and the specificity of advice are the things that conclude the overall experience + inspire me to give back as well.",
      },
      {
        author: 'Twyla Newton',
        role: 'Supervisor',
        quote:
          'Disha was really friendly and warm. She understood my concerns and gave me valuable advice on how to tackle some of my anxiety in meetings.',
      },
      {
        author: 'ADPList Mentee',
        role: '1:1 Session · Dec 2026',
        quote:
          'Disha was very helpful. She gave me clear, practical advice. Her experience in hiring made the feedback concrete, and I left with a real plan.',
      },
    ],
  };

  return new Response(JSON.stringify(payload, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
