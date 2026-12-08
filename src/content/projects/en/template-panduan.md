---
title: 'Template & seven-phase guide'
summary: 'A reusable Astro foundation with a working guide of 46 steps.'
role: 'Systems design'
year: '2026'
stack: ['Astro', 'Tailwind CSS', 'TypeScript', 'Zod']
order: 2
featured: true
links: []
---

## The problem

Every new project tends to repeat the same decisions: folder structure, colour tokens, WordPress access, error handling, and the order of work. Without notes, quality depends on memory.

## The approach

Instead of writing a separate document that is easy to forget, the guide lives inside the project as data. One JSON file feeds two things: a README people can read, and a step view in the dashboard that can be clicked.

The template provides a foundation that does not need to be decided again: Astro with static output, Tailwind for styling, Zod to validate WordPress responses, and a single API gateway in `src/lib/wp.ts`.

## What was built

- A project template with a dark theme, centralised colour tokens, and core pages.
- `PANDUAN/panduan.json` with 7 phases and 46 steps, each with a goal, time estimate, completion criteria, commands, and pitfalls.
- A README generator from the JSON, so the document and the dashboard never diverge.
- Per-project progress stored in `PANDUAN/progress.json`.

## The result

The template passes `astro check` with no errors and builds four static pages in about two seconds. The compiled CSS is roughly 12.5 KB.

The most useful part is not the template itself, but its side effect: because guide steps name an action, the dashboard can show a Build or Check WordPress button exactly where it is needed.

## Notes

The guide deliberately does not lock in one technology. Projects that need WooCommerce are pointed to classic WordPress rather than forced into a static site.
