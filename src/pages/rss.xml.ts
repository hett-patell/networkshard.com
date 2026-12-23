import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import MarkdownIt from 'markdown-it';
import sanitizeHtml from 'sanitize-html';
import { getPostSlug, getPublishedPosts } from '../lib/posts';
import { SITE } from '../lib/site';
import { getCategoryLabel, type CategoryId } from '../lib/taxonomy';

const md = new MarkdownIt({ html: true, linkify: true });

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();
  const site = context.site ?? new URL(SITE.url);

  const absolute = (attribute: 'href' | 'src'): sanitizeHtml.Transformer =>
    (tagName, attribs) => {
      const value = attribs[attribute];
      if (value?.startsWith('/')) attribs[attribute] = new URL(value, site).href;
      return { tagName, attribs };
    };

  return rss({
    title: 'networkshard — Het Patel',
    description:
      'Articles on cybersecurity, penetration testing, vulnerability assessment, and security research.',
    site,
    items: posts.map((post) => {
      // Render the raw markdown body to HTML, sanitize it, and resolve any
      // root-relative image/link URLs to absolute so feed readers can load them.
      const html = sanitizeHtml(md.render(post.body ?? ''), {
        allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img', 'figure', 'figcaption']),
        allowedAttributes: {
          ...sanitizeHtml.defaults.allowedAttributes,
          img: ['src', 'alt', 'title', 'loading', 'decoding'],
          a: ['href', 'name', 'target', 'rel'],
        },
        transformTags: {
          img: absolute('src'),
          a: absolute('href'),
        },
      });

      return {
        title: post.data.title,
        description: post.data.description,
        pubDate: post.data.date,
        link: `/blog/${getPostSlug(post)}/`,
        categories: [
          getCategoryLabel(post.data.category as CategoryId),
          ...(post.data.tags ?? []),
        ],
        content: html,
      };
    }),
  });
}
