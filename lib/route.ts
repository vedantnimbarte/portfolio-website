import type { SectionId } from '../types';

// Two kinds of page: home, and one per main project at /projects/<slug>.
// vite.config.ts writes a real HTML file for each, so plain links are enough.
export const projectHref = (slug: string) => `/projects/${slug}`;
export const homeHref = (section: SectionId) => (section === 'home' ? '/' : `/#${section}`);

/** The slug of the project page that is open, or null on the home page. */
export const openSlug = () => window.location.pathname.match(/^\/projects\/([a-z0-9-]+)\/?$/)?.[1] ?? null;
