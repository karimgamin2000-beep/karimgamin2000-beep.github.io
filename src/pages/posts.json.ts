import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { estimateReadingTime } from '../lib/posts';

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = (site?.toString() ?? 'https://karimgamin2000-beep.github.io').replace(/\/$/, '');
  const posts = (await getCollection('posts', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const payload = posts.map((post) => ({
    id: post.id,
    title: post.data.title,
    description: post.data.description,
    pubDate: post.data.pubDate.toISOString(),
    lang: post.data.lang,
    category: post.data.category,
    tags: post.data.tags,
    readingTime: estimateReadingTime(post.body),
    url: `${baseUrl}/posts/${post.id}/`,
  }));

  return new Response(JSON.stringify(payload), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
