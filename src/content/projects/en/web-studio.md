---
title: 'Web Studio'
summary: 'A local dashboard to create, build, and inspect website projects from one place.'
role: 'Design & development'
year: '2026'
stack: ['Node.js', 'Hono', 'Astro', 'WordPress REST']
order: 1
featured: true
links: []
---

## The problem

Starting a new website project always meant repeating the same sequence: copy the template, install dependencies, run a build, check the WordPress connection, then open another terminal for the dev server. Each step is simple, but moving between tools makes small mistakes hard to trace.

## The approach

I built a local dashboard that wraps the existing commands instead of replacing them. It has no build logic of its own; it calls `npm`, `git`, and the WordPress REST API, then shows the result.

The principle: one place to see status, one place to run actions, and no credentials written into project files.

## What was built

- Project creation from the template, including selective copying and `.env` generation.
- Streaming build logs over Server-Sent Events, so long tasks do not feel like a frozen terminal.
- A read-only WordPress check: HTTP status, site name, post count, and response time.
- Dev server control: start, stop, and automatic port detection.
- One action button per guide step, with progress stored inside the project.

## The result

The sample site builds in seconds and its status appears in the dashboard immediately. The WordPress check against a test site returned HTTP 200 with 1,126 posts in 1.8 seconds.

Basic security checks were included too: requests with a spoofed `Host` header get a 403, and unknown projects return 404.

## Notes

Web Studio only runs on `127.0.0.1` and is not designed to be exposed to the internet. The WordPress Application Password is stored as a machine environment variable, never in the repository.
