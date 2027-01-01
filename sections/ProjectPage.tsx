import React from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Github } from 'lucide-react';
import { CASES } from '../constants';
import { PROJECTS } from '../lib/projects';
import { homeHref, projectHref } from '../lib/route';
import { Cover } from '../components/graphics';
import { ProjectFacts, Story } from '../components/project';
import { Screenshot, find } from '../components/Screenshot';
import { Pill } from '../components/ui';

/** One main project on its own page, so it can be linked to and found. */
export const ProjectPage: React.FC<{ study: (typeof CASES)[number] }> = ({ study }) => {
  const p = PROJECTS.find((x) => x.name === study.name);
  if (!p) return null;
  const next = CASES[(CASES.indexOf(study) + 1) % CASES.length];

  return (
    <article id="home" className="shell pb-section pt-28 sm:pt-32">
      <a href={homeHref('work')} className="inline-flex items-center gap-2 py-2 t-small text-mute transition-colors hover:text-ink">
        <ArrowLeft size={15} aria-hidden /> All projects
      </a>
      <h1 className="mt-5 t-hero">{study.title}</h1>
      <p className="mt-5 max-w-2xl t-lead text-mute">{study.summary}</p>
      <div className="mt-7 flex flex-wrap items-center gap-3">
        {p.homepageUrl && (
          <Pill href={p.homepageUrl} target="_blank" rel="noreferrer"><ExternalLink size={15} aria-hidden /> Open website</Pill>
        )}
        {p.private ? (
          <span className="t-small text-mute">The code for this one is private.</span>
        ) : (
          <Pill href={p.githubUrl} target="_blank" rel="noreferrer" quiet={Boolean(p.homepageUrl)}><Github size={15} aria-hidden /> View source</Pill>
        )}
      </div>

      {find(p.name)
        ? <Screenshot name={p.name} title={study.title} className="mt-12 w-full rounded-2xl border border-line" />
        : <div className="card mt-12 overflow-hidden"><Cover name={p.name} large /></div>}

      <Story study={study} className="mt-12 gap-8 md:grid-cols-3" textClass="t-body" />
      <ProjectFacts p={p} />

      <a href={projectHref(next.slug)} className="card mt-14 flex items-center justify-between gap-6 p-6 transition-colors hover:border-mute">
        <span>
          <span className="block t-small text-mute">Next project</span>
          <span className="mt-1 block text-xl font-bold tracking-tight">{next.title}</span>
          <span className="mt-1 block t-small text-mute">{next.summary}</span>
        </span>
        <ArrowRight size={20} aria-hidden className="shrink-0" />
      </a>
    </article>
  );
};
