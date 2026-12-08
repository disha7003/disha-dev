import { SITE } from '../config/site';

export interface SubstackPost {
  title: string;
  description: string;
  pubDate: Date;
  url: string;
  category: string;
  source: 'Substack';
}

// Fallback snapshot from https://dishakay.substack.com/feed (linked from @disha7003)
// Ensures deterministic offline/sandbox builds even when network access is unavailable.
const FALLBACK_SUBSTACK_POSTS: SubstackPost[] = [
  {
    title: 'coasts of friendship',
    description: 'what failed friendships teach us / how to give feedback in friendship',
    pubDate: new Date('2026-04-20T06:28:20Z'),
    url: 'https://dishakay.substack.com/p/coasts-of-friendship',
    category: 'Substack',
    source: 'Substack',
  },
  {
    title: 'are you a moon or sun friend?',
    description: 'Moon people, I love you from a distance.',
    pubDate: new Date('2026-02-19T02:46:27Z'),
    url: 'https://dishakay.substack.com/p/are-you-a-moon-or-sun-friend',
    category: 'Substack',
    source: 'Substack',
  },
];

function decodeXml(str: string): string {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/<[^>]+>/g, '')
    .trim();
}

function parseRssItems(xml: string): SubstackPost[] {
  const items: SubstackPost[] = [];
  const itemMatches = xml.matchAll(/<item>([\s\S]*?)<\/item>/g);
  for (const match of itemMatches) {
    const block = match[1];
    const title = decodeXml(block.match(/<title>([\s\S]*?)<\/title>/)?.[1] || '');
    const link = decodeXml(block.match(/<link>([\s\S]*?)<\/link>/)?.[1] || '');
    const desc = decodeXml(block.match(/<description>([\s\S]*?)<\/description>/)?.[1] || '');
    const dateStr = decodeXml(block.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1] || '');
    if (!title || !link) continue;
    const pubDate = dateStr ? new Date(dateStr) : new Date();
    if (Number.isNaN(pubDate.valueOf())) continue;
    items.push({
      title,
      description: desc,
      pubDate,
      url: link,
      category: 'Substack',
      source: 'Substack',
    });
  }
  return items;
}

let cachedPosts: Promise<SubstackPost[]> | null = null;

/**
 * Fetches latest posts from Disha's Substack RSS feed at build time,
 * gracefully falling back to the cached snapshot when offline.
 */
export function getSubstackPosts(): Promise<SubstackPost[]> {
  if (cachedPosts) return cachedPosts;
  cachedPosts = (async () => {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 4000);
      const res = await fetch(SITE.links.substackFeed, { signal: controller.signal });
      clearTimeout(timeout);
      if (!res.ok) return FALLBACK_SUBSTACK_POSTS;
      const xml = await res.text();
      const parsed = parseRssItems(xml);
      return parsed.length > 0 ? parsed : FALLBACK_SUBSTACK_POSTS;
    } catch {
      return FALLBACK_SUBSTACK_POSTS;
    }
  })();
  return cachedPosts;
}
