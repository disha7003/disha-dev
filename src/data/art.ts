import type { ImageMetadata } from 'astro';
import manifest from './art-manifest.json';

export const ART_TAG_LABELS: Record<string, string> = {
  nature: 'Nature',
  botanical: 'Botanical',
  animals: 'Animals',
  architecture: 'Architecture',
  'still-life': 'Still life',
  portrait: 'Portrait',
  lettering: 'Lettering',
  abstract: 'Abstract',
};

export interface ArtworkItem {
  filename: string;
  path: string;
  caption: string;
  alt: string;
  isGif: boolean;
  tags: string[];
  mediumSlug: string;
  mediumLabel: string;
  image: ImageMetadata;
}

export interface ArtMedium {
  slug: string;
  label: string;
  description: string;
  cover?: ArtworkItem;
  artworks: ArtworkItem[];
}

const imageModules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/art/**/*.{jpg,jpeg,png,webp,gif}',
  { eager: true }
);

function resolveArtworkImage(relPath: string): ImageMetadata {
  const key = `../assets/${relPath}`;
  const mod = imageModules[key];
  if (!mod) {
    throw new Error(`Missing artwork asset: ${key}`);
  }
  return mod.default;
}

export const ART_MEDIUMS: ArtMedium[] = manifest.map((medium) => {
  const artworks = medium.artworks.map((item) => ({
    ...item,
    tags: item.tags ?? [],
    mediumSlug: medium.slug,
    mediumLabel: medium.label,
    image: resolveArtworkImage(item.path),
  }));
  const coverFilename = (medium as { coverFilename?: string }).coverFilename;
  const cover =
    (coverFilename ? artworks.find((a) => a.filename === coverFilename) : undefined) ??
    artworks[0];
  return {
    slug: medium.slug,
    label: medium.label,
    description: medium.description,
    cover,
    artworks,
  };
});

export const ALL_ARTWORKS: ArtworkItem[] = ART_MEDIUMS.flatMap((m) => m.artworks);

export function getArtMedium(slug: string): ArtMedium | undefined {
  return ART_MEDIUMS.find((m) => m.slug === slug);
}

export function formatArtTag(tag: string): string {
  return ART_TAG_LABELS[tag] ?? tag;
}
