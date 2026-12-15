import type { CollectionEntry } from 'astro:content';

// Shared by the writing index and static article routes.
export function isPublicWriting({ data }: CollectionEntry<'writing'>) {
  return !data.draft && data.published != null && data.published.getTime() <= Date.now();
}
