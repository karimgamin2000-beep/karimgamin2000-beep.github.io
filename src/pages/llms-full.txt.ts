import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '../config/site';

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = (site?.toString() ?? 'https://karimgamin2000-beep.github.io').replace(/\/$/, '');
  const posts = (await getCollection('posts', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const sections: string[] = [
    `# ${SITE_CONFIG.brand} — Full Technical Corpus`,
    '',
    `Author: ${SITE_CONFIG.author}`,
    `Source: ${baseUrl}/`,
    '',
    '---',
    '',
  ];

  for (const post of posts) {
    const url = `${baseUrl}/posts/${post.id}/`;
    const date = post.data.pubDate.toISOString().split('T')[0];
    sections.push(`## ${post.data.title}`);
    sections.push(`URL: ${url}`);
    sections.push(`Language: ${post.data.lang}`);
    sections.push(`Published: ${date}`);
    if (post.data.tags.length > 0) {
      sections.push(`Tags: ${post.data.tags.join(', ')}`);
    }
    sections.push(`Summary: ${post.data.description}`);
    sections.push('');
    sections.push((post.body ?? '').trim());
    sections.push('');
    sections.push('---');
    sections.push('');
  }

  return new Response(sections.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
