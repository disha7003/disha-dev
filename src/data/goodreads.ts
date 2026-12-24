import { SITE } from '../config/site';

export interface GoodreadsBook {
  title: string;
  shortTitle: string;
  author: string;
  coverUrl: string;
  reviewUrl: string;
}

// Verified live snapshot of Disha's Goodreads "currently-reading" shelf (user 9883969).
// Used only as fallback when building offline; live GitHub Actions builds fetch fresh data.
const FALLBACK_CURRENTLY_READING: GoodreadsBook[] = [
  {
    title: 'That Time I Lost My Mind',
    shortTitle: 'That Time I Lost My Mind',
    author: 'Adam Fletcher',
    coverUrl:
      'https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1664420256l/62819701._SX98_.jpg',
    reviewUrl: 'https://www.goodreads.com/review/show/9173265966',
  },
  {
    title: 'Actually, Nevermind',
    shortTitle: 'Actually, Nevermind',
    author: 'Taylor Tomlinson',
    coverUrl:
      'https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1781385050l/244294721._SX98_.jpg',
    reviewUrl: 'https://www.goodreads.com/review/show/9145938246',
  },
  {
    title: 'Sky Daddy',
    shortTitle: 'Sky Daddy',
    author: 'Kate Folk',
    coverUrl:
      'https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1721429985l/216247489._SX98_.jpg',
    reviewUrl: 'https://www.goodreads.com/review/show/9123726718',
  },
  {
    title: 'Remember: The Science of Memory and the Art of Forgetting',
    shortTitle: 'Remember',
    author: 'Lisa Genova',
    coverUrl:
      'https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1598831596l/54895704._SX98_.jpg',
    reviewUrl: 'https://www.goodreads.com/review/show/9002263403',
  },
  {
    title:
      'Self-Therapy: A Step-By-Step Guide to Creating Inner Wholeness Using IFS, a New, Cutting-Edge Therapy',
    shortTitle: 'Self-Therapy',
    author: 'Jay Earley',
    coverUrl:
      'https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1348632503l/6969927._SX98_.jpg',
    reviewUrl: 'https://www.goodreads.com/review/show/8730117832',
  },
  {
    title: "The Velvet Rage: Overcoming the Pain of Growing Up Gay in a Straight Man's World",
    shortTitle: 'The Velvet Rage',
    author: 'Alan Downs Ph. D.',
    coverUrl:
      'https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1438022452l/18935427._SX98_.jpg',
    reviewUrl: 'https://www.goodreads.com/review/show/8657029745',
  },
  {
    title: 'Short Stories in Spanish for Beginners',
    shortTitle: 'Short Stories in Spanish',
    author: 'Olly Richards',
    coverUrl:
      'https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1538656189l/42175803._SX98_.jpg',
    reviewUrl: 'https://www.goodreads.com/review/show/8519822486',
  },
  {
    title: "Madrigal's Magic Key to Spanish: A Creative and Proven Approach",
    shortTitle: "Madrigal's Magic Key to Spanish",
    author: 'Margarita Madrigal',
    coverUrl:
      'https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1320533927l/168813._SX98_.jpg',
    reviewUrl: 'https://www.goodreads.com/review/show/8519821998',
  },
  {
    title: 'Spanish Short Stories for Beginners (A1)',
    shortTitle: 'Spanish Short Stories (A1)',
    author: 'Fluent with Stories',
    coverUrl:
      'https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1751565922l/237874894._SX98_.jpg',
    reviewUrl: 'https://www.goodreads.com/review/show/8417019649',
  },
  {
    title: 'The Correspondent',
    shortTitle: 'The Correspondent',
    author: 'Virginia Evans',
    coverUrl:
      'https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1735235942l/223001257._SX98_.jpg',
    reviewUrl: 'https://www.goodreads.com/review/show/8216322156',
  },
];

function decodeHtml(str: string): string {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function makeShortTitle(title: string): string {
  const beforeColon = title.split(':')[0].trim();
  const base = beforeColon.length >= 6 ? beforeColon : title;
  return base.length > 34 ? `${base.slice(0, 32).trim()}…` : base;
}

function parseGoodreadsWidget(jsText: string): GoodreadsBook[] {
  const unescaped = jsText
    .replace(/\\\//g, '/')
    .replace(/\\"/g, '"')
    .replace(/\\'/g, "'")
    .replace(/\\n/g, '\n');

  const blocks = unescaped.split('gr_custom_each_container_').slice(1);
  const books: GoodreadsBook[] = [];

  for (const block of blocks) {
    const titleMatch = block.match(
      /gr_custom_title_[^>]*>[\s\S]*?<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/
    );
    const authorMatch = block.match(
      /gr_custom_author_[^>]*>[\s\S]*?<a[^>]*>([\s\S]*?)<\/a>/
    );
    const imgMatch = block.match(/<img[^>]*src="([^"]+)"/);

    if (!titleMatch) continue;
    const reviewUrl = decodeHtml(titleMatch[1]).split('?')[0];
    const title = decodeHtml(titleMatch[2]);
    const author = authorMatch ? decodeHtml(authorMatch[1]) : '';
    const coverUrl = imgMatch ? decodeHtml(imgMatch[1]) : '';
    if (!title) continue;

    books.push({
      title,
      shortTitle: makeShortTitle(title),
      author,
      coverUrl,
      reviewUrl,
    });
  }

  return books;
}

let cachedReading: Promise<GoodreadsBook[]> | null = null;

/**
 * Fetches Disha's live "currently-reading" Goodreads shelf at build time,
 * falling back cleanly to the cached snapshot when offline.
 */
export function getCurrentlyReadingBooks(): Promise<GoodreadsBook[]> {
  if (cachedReading) return cachedReading;
  cachedReading = (async () => {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 4500);
      const res = await fetch(SITE.links.goodreadsCurrentlyReadingWidget, {
        signal: controller.signal,
      });
      clearTimeout(timeout);
      if (!res.ok) return FALLBACK_CURRENTLY_READING;
      const text = await res.text();
      const parsed = parseGoodreadsWidget(text);
      return parsed.length > 0 ? parsed : FALLBACK_CURRENTLY_READING;
    } catch {
      return FALLBACK_CURRENTLY_READING;
    }
  })();
  return cachedReading;
}
