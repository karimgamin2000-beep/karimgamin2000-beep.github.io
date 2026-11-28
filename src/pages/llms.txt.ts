import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '../config/site';

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = (site?.toString() ?? 'https://karimgamin2000-beep.github.io').replace(/\/$/, '');
  const posts = (await getCollection('posts', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const lines: string[] = [
    `# ${SITE_CONFIG.brand} — AI Engineering & Developer Tools`,
    '',
    `> Personal technical blog by ${SITE_CONFIG.author} (Computer Science, AI, Data & Robotics). Zero-fluff notes on AI software factories, autonomous agents, software architecture, and modern developer workflows.`,
    '',
    `- Site: ${baseUrl}/`,
    `- About: ${baseUrl}/about/`,
    `- RSS Feed: ${baseUrl}/rss.xml`,
    `- Full corpus for LLMs: ${baseUrl}/llms-full.txt`,
    '',
    '## Articles',
    '',
  ];

  for (const post of posts) {
    const url = `${baseUrl}/posts/${post.id}/`;
    const date = post.data.pubDate.toISOString().split('T')[0];
    const tags = post.data.tags.length > 0 ? ` | tags: ${post.data.tags.join(', ')}` : '';
    lines.push(
      `- [${post.data.title}](${url}) (${post.data.lang.toUpperCase()}, ${date}${tags}): ${post.data.description}`
    );
  }

  return new Response(lines.join('\n') + '\n', {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
