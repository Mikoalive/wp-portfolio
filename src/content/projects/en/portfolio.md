---
title: 'Bilingual portfolio'
summary: 'The site you are reading: a services portfolio with Markdown content, two languages, and a static deploy.'
role: 'Design & development'
year: '2026'
stack: ['Astro', 'TypeScript', 'Tailwind CSS', 'Cloudflare Pages']
order: 3
featured: true
links:
  - label: 'Repository'
    href: 'https://github.com/Mikoalive/wp-portfolio'
---

## The problem

A services portfolio has to convince two different readers: local clients who want to know the process and the price, and international readers who judge how you work. A single gallery page cannot serve both.

## The approach

Indonesian is the default at `/`, English at `/en/`. Every page has a clear counterpart, with `hreflang` so search engines do not treat them as duplicates.

Project content is stored as Markdown per language, while interface text and the service list live as TypeScript data. Pages are built from the same components, so a design fix does not have to be made twice.

## What was built

- 16 pages: home, services, work, project detail, about, and contact in two languages.
- A content structure with Zod validation and separate collections per language.
- A dark theme with centralised colour tokens and text contrast above 4.5:1.
- A bilingual sitemap, canonical URLs, Open Graph, and structured data.
- No client-side JavaScript framework; every page is rendered as static HTML.

## The result

The site builds in seconds and can be hosted without a server. With no database or PHP, the only running cost is the domain.

## Notes

The hard part is not the code, but keeping two versions of the copy in sync. That is why every page uses the same component and only the text changes.
