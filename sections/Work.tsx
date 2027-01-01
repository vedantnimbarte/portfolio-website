import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { Project } from '../types';
import { CASES, CONTACT } from '../constants';
import { PROJECTS } from '../lib/projects';
import { projectHref } from '../lib/route';
import { Cover, LanguageStrip } from '../components/graphics';
import { Pill, SectionHead } from '../components/ui';
import { useSite } from '../hooks/useSite';

const link = 'inline-flex items-center gap-1 t-small font-semibold underline decoration-line underline-offset-4 transition-colors hover:decoration-sun';

// The main languages only: no docs formats, scripts or leftovers.
const MINOR = new Set(['Other', 'MDX', 'HTML', 'CSS', 'Shell']);
const languages = (p: Project) =>
  p.languages
    .filter((l) => l.percent >= 5 && !MINOR.has(l.name))
    .slice(0, 2)
    .map((l) => (l.name === 'Cuda' ? 'CUDA' : l.name))
    .join(', ');

const Links: React.FC<{ project: Project }> = ({ project: p }) => (
  <>
    {p.homepageUrl && (
      <a href={p.homepageUrl} target="_blank" rel="noreferrer" aria-label={`${p.title}: website`} className={`${link} relative z-10`}>
        Website <ArrowUpRight size={14} aria-hidden />
      </a>
    )}
    {p.private ? (
      <span className="t-small text-mute">Private code</span>
    ) : (
      <a href={p.githubUrl} target="_blank" rel="noreferrer" aria-label={`${p.title}: code`} className={`${link} relative z-10`}>
        Code <ArrowUpRight size={14} aria-hidden />
      </a>
    )}
  </>
);

const cardBox =
  'card relative flex flex-col transition-colors hover:border-mute has-[button:focus-visible]:outline-2 has-[button:focus-visible]:outline-offset-4 has-[button:focus-visible]:outline-sun';

/** The button covers the whole card; the links sit above it. */
const OpenButton: React.FC<{ name: string; className: string; children: React.ReactNode }> = ({ name, className, children }) => {
  const { dispatch } = useSite();
  return (
    <button
      type="button"
      onClick={() => dispatch({ type: 'OPEN_PROJECT', name })}
      className={`text-left font-bold tracking-tight after:absolute after:inset-0 after:rounded-[1rem] focus-visible:outline-none ${className}`}
    >
      {children}
    </button>
  );
};

/* The main projects: a picture and one line. The full story opens on click. */
const Featured: React.FC<{ study: (typeof CASES)[number]; project: Project }> = ({ study, project: p }) => (
  <li data-project={p.name} className={cardBox}>
    <Cover name={p.name} />
    <div className="flex flex-1 flex-col p-5">
      <div className="flex items-baseline justify-between gap-4">
        <h3><OpenButton name={p.name} className="text-xl">{study.title}</OpenButton></h3>
        <p className="t-small text-mute">{languages(p)}</p>
      </div>
      <p className="mt-1.5 t-body text-mute">{study.summary}</p>
      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-4">
        <Links project={p} />
        <a href={projectHref(study.slug)} aria-label={`${study.title}: full page`} className="relative z-10 ml-auto inline-flex items-center gap-1 t-small text-mute transition-colors hover:text-ink">
          Full page <ArrowRight size={14} aria-hidden />
        </a>
      </div>
    </div>
  </li>
);

const Card: React.FC<{ project: Project }> = ({ project: p }) => (
  <li data-project={p.name} className={`${cardBox} p-5`}>
    <h4><OpenButton name={p.name} className="text-base">{p.title}</OpenButton></h4>
    <p className="mt-1 line-clamp-2 t-small text-mute">{p.description}</p>
    <div className="mt-auto pt-4">
      <LanguageStrip languages={p.languages} />
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
        <span className="mr-auto t-small text-mute">{languages(p)}</span>
        <Links project={p} />
      </div>
    </div>
  </li>
);

const TOLD = new Set(CASES.map((c) => c.name));

const MORE = PROJECTS.filter((p) => !TOLD.has(p.name));
const FIRST = 6;

export const Work: React.FC = () => {
  const [all, setAll] = useState(false);
  return (
  <section id="work" aria-labelledby="work-title" className="shell py-section">
    <SectionHead id="work-title" title="My work">
      Products and tools I have built myself. Open any of them for the full story.
    </SectionHead>

    <ul className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-5 md:grid-cols-2">
      {CASES.map((study) => {
        const project = PROJECTS.find((p) => p.name === study.name);
        return project && <Featured key={study.name} study={study} project={project} />;
      })}
    </ul>

    <div className="mt-12 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h3 className="text-2xl font-bold tracking-tight">More projects</h3>
        <p className="mt-1 t-small text-mute">The one I worked on last comes first.</p>
      </div>
      <Pill href={CONTACT.github} target="_blank" rel="noreferrer" quiet>More on GitHub</Pill>
    </div>
    <ul className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {MORE.slice(0, all ? undefined : FIRST).map((p) => <Card key={p.name} project={p} />)}
    </ul>
    {MORE.length > FIRST && (
      <button
        type="button"
        aria-expanded={all}
        onClick={() => setAll(!all)}
        className="mx-auto mt-6 flex items-center rounded-full border border-line px-5 py-2.5 t-small font-semibold transition-colors hover:border-ink"
      >
        {all ? 'Show fewer' : `Show all ${MORE.length}`}
      </button>
    )}
  </section>
  );
};
