import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

export const GET: APIRoute = async () => {
  const localPosts = await getCollection('writing');
  const today = new Date().toISOString().slice(0, 10);

  const staticRoutes = [
    { path: '/', lastmod: today, priority: '1.0' },
    { path: '/work/', lastmod: today, priority: '0.9' },
    { path: '/writing/', lastmod: today, priority: '0.9' },
    { path: '/personal/', lastmod: today, priority: '0.7' },
    { path: '/changelog/', lastmod: today, priority: '0.5' },
  ];

  const postRoutes = localPosts
    .sort((a, b) => new Date(b.data.date).getTime() - new Date(a.data.date).getTime())
    .map((post) => ({
      path: `/writing/${post.id}/`,
      lastmod: new Date(post.data.date).toISOString().slice(0, 10),
      priority: post.data.category === "GSoC '19" ? '0.4' : '0.7',
    }));

  const urlsXml = [...staticRoutes, ...postRoutes]
    .map(
      (entry) => `  <url>
    <loc>${new URL(entry.path, SITE.url).href}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
