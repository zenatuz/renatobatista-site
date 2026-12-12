import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { site, withBase } from '../../data/site';

export async function GET(context: APIContext) {
  const posts = (await getCollection('blogEn', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );

  return rss({
    title: site.title,
    description:
      'Senior Cloud & DevOps Engineer working with Azure, AWS, Kubernetes and Terraform. Notes on infrastructure, security and life along the way.',
    site: context.site ?? site.url,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.subtitle ?? post.data.description ?? '',
      pubDate: post.data.date,
      link: withBase(`/en/blog/${post.id}/`),
      categories: post.data.tags,
    })),
    customData: `<language>en-us</language>`,
  });
}
