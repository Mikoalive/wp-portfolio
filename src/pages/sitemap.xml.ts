import type { APIRoute } from 'astro';
import { projectPath, ROUTES, type RouteKey } from '../lib/i18n';
import { getProjects } from '../lib/projects';

const STATIC_KEYS: RouteKey[] = ['home', 'services', 'work', 'about', 'contact'];

interface Group {
  id: string;
  en: string;
}

export const GET: APIRoute = async ({ site }) => {
  const origin = site ?? new URL('https://wp-portfolio.pages.dev');
  const absolute = (path: string) => new URL(path, origin).toString();

  const groups: Group[] = STATIC_KEYS.map((key) => ({
    id: ROUTES[key].id,
    en: ROUTES[key].en,
  }));

  const projects = await getProjects('id');
  for (const project of projects) {
    groups.push({
      id: projectPath('id', project.id),
      en: projectPath('en', project.id),
    });
  }

  const urls = groups.flatMap((group) => {
    const idUrl = absolute(group.id);
    const enUrl = absolute(group.en);
    const alternates = `
    <xhtml:link rel="alternate" hreflang="id" href="${idUrl}" />
    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${idUrl}" />`;

    return [
      { loc: idUrl, alternates },
      { loc: enUrl, alternates },
    ];
  });

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls
  .map(({ loc, alternates }) => `  <url>\n    <loc>${loc}</loc>${alternates}\n  </url>`)
  .join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
