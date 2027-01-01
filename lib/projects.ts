import type { Project } from '../types';
import projectsData from '../data/projects.json';

/** Every project, the one worked on last first. */
export const PROJECTS = [...(projectsData as Project[])].sort((a, b) => b.pushedAt.localeCompare(a.pushedAt));

export const CATEGORY: Record<Project['category'], string> = {
  ai: 'AI',
  systems: 'Systems and infrastructure',
  apps: 'Desktop and web apps',
};
