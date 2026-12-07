import { getCollection, type CollectionEntry } from 'astro:content';

export type PostEntry = CollectionEntry<'post'>;
export type AboutEntry = CollectionEntry<'about'>;

export interface TagCount {
  name: string;
  count: number;
}

/**
 * Returns visible blog posts (excluding drafts in production), sorted newest first.
 */
export async function getPublishedPosts(): Promise<PostEntry[]> {
  const posts = await getCollection('post', ({ data }) => {
    return import.meta.env.DEV || data.draft !== true;
  });

  return posts.sort((a, b) => {
    const timeA = a.data.pubDate?.getTime() ?? 0;
    const timeB = b.data.pubDate?.getTime() ?? 0;
    return timeB - timeA;
  });
}

/**
 * Aggregates tag frequencies across posts, prefixed with an "All" summary entry.
 */
export function getTagCounts(posts: PostEntry[]): TagCount[] {
  const counts: Record<string, number> = { All: posts.length };

  for (const post of posts) {
    for (const rawTag of post.data.tags ?? []) {
      const tag = rawTag.trim();
      if (!tag) continue;
      counts[tag] = (counts[tag] ?? 0) + 1;
    }
  }

  return Object.entries(counts).map(([name, count]) => ({ name, count }));
}

/**
 * Returns the optional About page entry from `src/content/about.md`.
 * Deleting `src/content/about.md` disables the `/about` route and header link automatically.
 */
export async function getAboutEntry(): Promise<AboutEntry | undefined> {
  const entries = await getCollection('about');
  return entries[0];
}
