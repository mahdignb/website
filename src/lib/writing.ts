import type { CollectionEntry } from 'astro:content';

// Shared by the writing index and static article routes.
export function isPublicWriting({ id, data }: CollectionEntry<'writing'>) {
  return (
    id === 'performance-engineering-lab' || (data.published != null && data.published.getTime() <= Date.now())
  );
}
