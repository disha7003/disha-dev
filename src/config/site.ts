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
    // TODO: Review mentorship link & copy before updating
    mentorship: 'https://adplist.org/mentors/disha',
    coachingBooking: 'https://calendar.app.google/aBp7ruFmnsadC2Wg9',
    coachingCalendar:
      'https://calendar.google.com/calendar/appointments/AcZssZ2HUb9S6li09yTHMaNJ5zIkCLXR4JU9Qt7c4ZI=',
    coachingEmbed:
      'https://calendar.google.com/calendar/appointments/AcZssZ2HUb9S6li09yTHMaNJ5zIkCLXR4JU9Qt7c4ZI=?gv=true',
    // TODO: Replace public/disha_resume.pdf (and legacy copy) when updating CV
    cv: '/disha_resume.pdf',
  },
  forms: {
    // TODO: Replace with your Formspree form endpoint (https://formspree.io/ — free tier: 50/month)
    contactAction: 'https://formspree.io/f/YOUR_FORMSPREE_ID',
    // TODO: Replace with your Buttondown username (https://buttondown.com/ — free up to 100 subscribers)
    // Or swap for a second Formspree endpoint if you prefer a single service.
    updatesAction: 'https://buttondown.com/api/emails/embed-subscribe/YOUR_BUTTONDOWN_USERNAME',
  },
} as const;

/**
 * Prefix internal paths with Astro's configured BASE_URL so every link works
 * identically on `/disha-dev/` preview and `/` custom domain after cutover.
 */
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  if (cleanPath === '/') {
    return base ? `${base}/` : '/';
  }
  return `${base}${cleanPath}`;
}
