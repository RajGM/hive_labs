import data from '@/content/content.json';

export type Theme = { id: string; title: string; description: string; pathway: string };
export type Publication = { id: string; title: string; authors: string; venue: string; year: number; award: string | null; summary: string; theme: string; url: string };
export type Person = { id: string; name: string; role: string; group: string; photo: string; url: string };
export type Activity = { id: string; date: string; type: string; markdown: string; url: string | null; photo: string | null };
export type Organisation = { id: string; name: string; url: string; logo: string };

export const content = data;
export const themes: Theme[] = data.themes;
export const publications: Publication[] = data.publications as Publication[];
export const people: Person[] = data.people as Person[];
export const activities: Activity[] = data.activities;
export const partners: Organisation[] = data.partners;
export const funders: Organisation[] = data.funders;

export const SITE = 'https://hive.chia.cam.ac.uk';
export const AGENDA = '/documents/hive-research-agenda-2026.pdf';

export const inGroup = (group: string) => people.filter((p) => p.group === group);
export const inTheme = (theme: string) => publications.filter((p) => p.theme === theme);
export const count = (n: number, one: string) => `${n} ${n === 1 ? one : `${one}s`}`;
// These two photos were matched to an activity by file date only, so they stay hidden until the lab confirms them.
export const unconfirmedPhotos = new Set(['photo-lloyds-leading-with-ai-2026', 'photo-cambridge-festival-2026']);
/** Straight quotes in the source data become curly ones. */
export const curl = (s: string) => s.replace(/(^|[\s(])'/g, '$1‘').replace(/'/g, '’');
