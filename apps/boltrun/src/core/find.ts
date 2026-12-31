import type { Job } from './job.ts';

/** The jobs page shows its search field from this many jobs. */
export const FIND_FROM = 8;

/** Lowercase, accent-free, single-spaced text for matching. */
export function fold(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Jobs whose name, note or cloth name contains every word of the query, in original order. */
export function findJobs(jobs: readonly Job[], query: string): Job[] {
  const words = fold(query)
    .split(' ')
    .filter((w) => w.length > 0);
  if (words.length === 0) return [...jobs];
  return jobs.filter((job) => {
    const haystack = [fold(job.name), fold(job.note), fold(job.fabric.name)];
    return words.every((word) => haystack.some((field) => field.includes(word)));
  });
}
