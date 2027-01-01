import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../types';
import { CASES, CONTACT } from '../constants';
import { CATEGORY, PROJECTS } from '../lib/projects';
import { Screenshot } from '../components/Screenshot';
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

/* A few projects told properly: the problem, the answer and one decision. */
const Case: React.FC<{ study: (typeof CASES)[number]; project: Project }> = ({ study, project: p }) => (
  <article aria-labelledby={`case-${p.name}`} className="grid gap-x-12 gap-y-6 border-t border-line py-10 md:grid-cols-[15rem_minmax(0,1fr)]">
    <div>
      <h3 id={`case-${p.name}`} className="text-2xl font-bold tracking-tight">{study.title}</h3>
      <p className="mt-1 t-small text-mute">{languages(p)}</p>
      <div className="mt-4 flex gap-5"><Links project={p} /></div>
    </div>
    <div>
      <dl className="grid gap-6 lg:grid-cols-3">
        {([['The problem', study.problem], ['What I built', study.built], ['A key decision', study.decision]] as const).map(([label, text]) => (
          <div key={label}>
            <dt className="t-small font-semibold">{label}</dt>
            <dd className="mt-1.5 t-body text-mute">{text}</dd>
          </div>
        ))}
      </dl>
      <Screenshot name={p.name} title={study.title} className="mt-8 w-full rounded-xl border border-line" />
    </div>
  </article>
);

const Card: React.FC<{ project: Project }> = ({ project: p }) => {
  const { dispatch } = useSite();
  return (
    <li
      data-project={p.name}
      className="card relative flex flex-col p-6 transition-colors hover:border-mute has-[button:focus-visible]:outline-2 has-[button:focus-visible]:outline-offset-4 has-[button:focus-visible]:outline-sun"
    >
      <p className="text-xs text-mute">{CATEGORY[p.category]}</p>
      {/* The button covers the whole card; the links sit above it. */}
      <h4 className="mt-2">
        <button
          type="button"
          onClick={() => dispatch({ type: 'OPEN_PROJECT', name: p.name })}
          className="text-left text-lg font-bold tracking-tight after:absolute after:inset-0 after:rounded-[1rem] focus-visible:outline-none"
        >
          {p.title}
        </button>
      </h4>
      <p className="mt-2 line-clamp-3 t-small text-mute">{p.description}</p>
      <p className="mt-4 t-small">{languages(p)}</p>
      <div className="mt-auto flex gap-5 pt-5"><Links project={p} /></div>
    </li>
  );
};

const TOLD = new Set(CASES.map((c) => c.name));

export const Work: React.FC = () => (
  <section id="work" aria-labelledby="work-title" className="shell py-section">
    <SectionHead id="work-title" title="My work">
      Products and tools I have built myself.
    </SectionHead>

    <div className="mt-12">
      {CASES.map((study) => {
        const project = PROJECTS.find((p) => p.name === study.name);
        return project && <Case key={study.name} study={study} project={project} />;
      })}
    </div>

    <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-line pt-10">
      <div>
        <h3 className="text-2xl font-bold tracking-tight">More projects</h3>
        <p className="mt-1 t-small text-mute">The one I worked on last comes first. Open one for the details.</p>
      </div>
      <Pill href={CONTACT.github} target="_blank" rel="noreferrer" quiet>More on GitHub</Pill>
    </div>
    <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {PROJECTS.filter((p) => !TOLD.has(p.name)).map((p) => <Card key={p.name} project={p} />)}
    </ul>
  </section>
);
