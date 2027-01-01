import React from 'react';
import type { Project } from '../types';
import { CASES } from '../constants';
import { relativeTime } from '../lib/format';
import { LanguageStrip } from './graphics';

/* Shared by the project modal and the project pages. */

/** The problem, the answer and one decision. */
export const Story: React.FC<{ study: (typeof CASES)[number]; className: string; textClass: string }> = ({
  study, className, textClass,
}) => (
  <dl className={`grid ${className}`}>
    {([['The problem', study.problem], ['What I built', study.built], ['A key decision', study.decision]] as const).map(([label, text]) => (
      <div key={label}>
        <dt className={`${textClass} font-semibold`}>{label}</dt>
        <dd className={`mt-1 ${textClass} text-mute`}>{text}</dd>
      </div>
    ))}
  </dl>
);

const monthYear = (iso: string) => new Date(iso).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

// Activity first: is this real, alive and shipped? Only facts the repo has.
const stats = (p: Project) =>
  [
    { value: p.commits.toLocaleString('en-US'), label: 'commits' },
    p.release && { value: p.release.tag, label: `latest release, ${relativeTime(p.release.publishedAt)}` },
    { value: monthYear(p.createdAt), label: 'started' },
    { value: relativeTime(p.pushedAt), label: 'last updated' },
    !p.private && p.stars > 0 && { value: p.stars, label: p.stars === 1 ? 'star on GitHub' : 'stars on GitHub' },
  ].filter((s) => s !== null && typeof s !== 'boolean');

/** Activity, languages and topics, straight from the repo. */
export const ProjectFacts: React.FC<{ p: Project }> = ({ p }) => {
  const langNames = new Set(p.languages.map((l) => l.name.toLowerCase()));
  const topics = p.topics.filter((t) => !langNames.has(t.toLowerCase()));
  return (
    <>
      <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-5 border-y border-line py-5">
        {stats(p).map((s) => (
          <div key={s.label} className="flex flex-col-reverse justify-end">
            <dt className="mt-1 text-xs text-mute">{s.label}</dt>
            <dd className="text-lg font-bold leading-none tabular-nums">{s.value}</dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-6 t-small font-semibold">Languages</h3>
      <div className="mt-2.5"><LanguageStrip languages={p.languages} /></div>
      <p className="mt-2 t-small text-mute">{p.languages.map((l) => `${l.name} ${l.percent}%`).join(', ')}</p>
      {topics.length > 0 && (
        <>
          <h3 className="mt-5 t-small font-semibold">Topics</h3>
          <p className="mt-1 t-small text-mute">{topics.join(', ')}</p>
        </>
      )}
    </>
  );
};
