import { LucideIcon } from "lucide-react";

export interface Experience {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
}

// Shape emitted by scripts/fetch-projects.mjs → data/projects.json
export interface Project {
  name: string;
  title: string;
  description: string;
  tech: string[];
  language: string | null;
  stars: number;
  updatedAt: string;
  githubUrl: string;
  /** Live deployment, never a GitHub link. */
  homepageUrl: string | null;
  topics: string[];
  /** Share of code by size, GitHub's colours, under 1% folded into Other. */
  languages: { name: string; color: string; percent: number }[];
  private: boolean;
  category: 'ai' | 'systems' | 'apps';
  /** Commits on the default branch. */
  commits: number;
  forks: number;
  createdAt: string;
  pushedAt: string;
  /** SPDX id, or null when GitHub can't identify one. */
  license: string | null;
  release: { tag: string; publishedAt: string } | null;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface Stat {
  label: string;
  value: string;
}

export interface FeatureBlock {
  title: string;
  description: string;
  icon: LucideIcon;
}
/* ------------------------------------------------------------------ sections */

// Every in-page anchor the palette and the assistant can jump to.
export type SectionId = 'home' | 'work' | 'jarvis' | 'process' | 'stack' | 'experience' | 'services' | 'contact';

/* ----------------------------------------------------------------- knowledge */

// An action a knowledge entry can offer alongside its answer.
export type KbAction =
  | { kind: 'section'; label: string; section: SectionId }
  | { kind: 'project'; label: string; name: string }
  | { kind: 'copy'; label: string; value: string }
  | { kind: 'link'; label: string; href: string };

export interface KbEntry {
  id: string;           // 'exp/cloudairy' | 'project/dlm' | 'intent/hire'
  cite: string;         // provenance line, e.g. '→ exp/cloudairy · 2024–present'
  body: string;         // the answer; hard facts verbatim from source data
  aliases?: string[];   // query terms absent from body, e.g. ['k8s','iac']
  actions?: KbAction[];
  weight?: number;      // default 1; hand-written intents lean slightly higher
}

export interface Answer {
  query: string;
  entries: KbEntry[];   // 1–3, best first; the fallback entry on a miss
  hit: boolean;
}

export interface Message {
  id: number;
  role: 'visitor' | 'console';
  text: string;
  answer?: Answer;
}

/* ------------------------------------------------------------------- command */

export interface Command {
  id: string;
  group: 'section' | 'action' | 'project';
  label: string;
  hint?: string;        // right-aligned, e.g. 'Rust · 2★'
  keywords?: string[];
  icon: LucideIcon;
}
