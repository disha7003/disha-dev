export const SITE = {
  name: 'Disha',
  title: 'Disha — Engineer, Coach, Painter, Reader',
  description:
    'Personal corner of the internet by Disha: 1:1 coaching & mentoring, writing, watercolor & block print art, and book notes.',
  url: 'https://disha.dev',
  email: 'disha@disha.dev',
  links: {
    linkedin: 'https://www.linkedin.com/in/disha7003/',
    goodreads: 'https://www.goodreads.com/user/show/9883969-disha',
    goodreadsBlogShelf:
      'https://www.goodreads.com/review/list/9883969-disha?shelf=blog',
    substack: 'https://substack.com/@disha7003',
    substackPublication: 'https://dishakay.substack.com',
    substackFeed: 'https://dishakay.substack.com/feed',
    mentorship: 'https://adplist.org/mentors/disha',
    // Direct "One-time coaching" Google Calendar schedule
    coachingOneTimeUrl: 'https://calendar.app.google/aBp7ruFmnsadC2Wg9',
    coachingOneTimeEmbed:
      'https://calendar.google.com/calendar/appointments/schedules/AcZssZ0dAwbD9uY33Cu3jzfTvcjZVPpdCAZ6ynovYlc0wmeA2RAiyKyBv8TP9aCezJs0PZ_KFMdLQQGg?gv=true',
    coachingPeerUrl: 'https://calendar.app.google/zheSYPKSimAAyybNA',
    cv: '/disha_resume.pdf',
  },
  forms: {
    // Google Form -> Google Sheet backend for "Occasional notes / Stay in the loop"
    updatesGoogleFormAction:
      'https://docs.google.com/forms/d/e/1FAIpQLSfMB2zqInUWjN-cbFcK1zNZ31ofvAVO6JrSMy_YEaT4AL_4rQ/formResponse',
    updatesGoogleFormEmailEntry: 'entry.1876718644',
    updatesGoogleFormViewUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSfMB2zqInUWjN-cbFcK1zNZ31ofvAVO6JrSMy_YEaT4AL_4rQ/viewform',
    // Optional — paste a Google Form URL for Contact (falls back cleanly to email if empty)
    contactGoogleForm: '',
  },
} as const;

/**
 * Estimate reading time in minutes from raw Markdown content.
 */
export function getReadingTime(body: string | undefined): string {
  if (!body) return '1 min read';
  const words = body
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/[#*_`>\-\[\]()]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 220));
  return `${minutes} min read`;
}

/**
 * Prefix internal paths with Astro's configured BASE_URL so every link works
 * identically on a subpath preview and at root `/`.
 */
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  if (cleanPath === '/') {
    return base ? `${base}/` : '/';
  }
  return `${base}${cleanPath}`;
}
