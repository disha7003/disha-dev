import type { APIRoute } from 'astro';
import { SITE } from '../../config/site';
import { ART_MEDIUMS } from '../../data/art';

export const GET: APIRoute = () => {
  const mediums = ART_MEDIUMS.map((m) => ({
    slug: m.slug,
    label: m.label,
    description: m.description,
    count: m.artworks.length,
    url: `${SITE.url}/art/${m.slug}/`,
    works: m.artworks.map((w) => ({
      caption: w.caption || null,
      alt: w.alt,
      tags: w.tags,
    })),
  }));

  const payload = {
    url: `${SITE.url}/art/`,
    total_works: mediums.reduce((sum, m) => sum + m.count, 0),
    mediums,
  };

  return new Response(JSON.stringify(payload, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
