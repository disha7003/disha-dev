import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE, getReadingTime } from '../../config/site';
import { getSubstackPosts } from '../../data/substack';

export const GET: APIRoute = async () => {
  const localPosts = (await getCollection('blog')).map((post) => ({
    slug: post.id,
    title: post.data.title,
    description: post.data.description,
    date: post.data.pubDate.toISOString().slice(0, 10),
    category: post.data.category,
    reading_time: getReadingTime(post.body),
    source: 'disha.dev',
    url: `${SITE.url}/blog/${post.id}/`,
    markdown: (post.body || '').trim(),
  }));

  const substackPosts = (await getSubstackPosts()).map((post) => ({
    slug: null,
    title: post.title,
    description: post.description,
    date: post.pubDate.toISOString().slice(0, 10),
    category: post.category,
    reading_time: null,
    source: 'Substack',
    url: post.url,
    markdown: null,
  }));

  const essays = [...localPosts, ...substackPosts].sort((a, b) => b.date.localeCompare(a.date));

  return new Response(JSON.stringify({ count: essays.length, essays }, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
