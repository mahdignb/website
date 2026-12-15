import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { isPublicWriting } from '../lib/writing';

export const GET: APIRoute = async ({ site }) => {
  const posts = await getCollection('writing', isPublicWriting);
  return rss({
    site: site!,
    title: 'Mahdi Ghanbari — Writing',
    description: 'Engineering notes on distributed systems and reliability.',
    items: posts.sort((a,b) => b.data.published!.getTime() - a.data.published!.getTime())
      .map(({id, data}) => ({
        title: data.title, description: data.summary,
        pubDate: data.published, link: `/writing/${id}/`,
      })),
  });
};
