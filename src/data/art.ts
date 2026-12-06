import type { ImageMetadata } from 'astro';
import manifest from './art-manifest.json';

export interface ArtworkItem {
  filename: string;
  path: string;
  caption: string;
  alt: string;
  isGif: boolean;
  image: ImageMetadata;
}

export interface ArtMedium {
  slug: string;
  label: string;
  description: string;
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

export const ART_MEDIUMS: ArtMedium[] = manifest.map((medium) => ({
  slug: medium.slug,
  label: medium.label,
  description: medium.description,
  artworks: medium.artworks.map((item) => ({
    ...item,
    image: resolveArtworkImage(item.path),
  })),
}));

export function getArtMedium(slug: string): ArtMedium | undefined {
  return ART_MEDIUMS.find((m) => m.slug === slug);
}
