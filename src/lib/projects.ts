import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './site';

export type ProjectEntry = CollectionEntry<'projectsId'> | CollectionEntry<'projectsEn'>;

/** Urutkan: nomor urut dulu, lalu tahun terbaru. */
function sortProjects(projects: ProjectEntry[]): ProjectEntry[] {
  return projects.sort((a, b) => {
    if (a.data.order !== b.data.order) return a.data.order - b.data.order;
    return b.data.year.localeCompare(a.data.year);
  });
}

export async function getProjects(lang: Lang): Promise<ProjectEntry[]> {
  const projects =
    lang === 'id'
      ? await getCollection('projectsId', ({ data }) => !data.draft)
      : await getCollection('projectsEn', ({ data }) => !data.draft);

  return sortProjects(projects);
}

export async function getFeaturedProjects(lang: Lang, limit = 3): Promise<ProjectEntry[]> {
  const projects = await getProjects(lang);
  return projects.filter((project) => project.data.featured).slice(0, limit);
}

export async function getProject(lang: Lang, slug: string): Promise<ProjectEntry | null> {
  const projects = await getProjects(lang);
  return projects.find((project) => project.id === slug) ?? null;
}
