import React from 'react';
import { EXPERIENCE_DATA } from '../constants';
import { SectionHead } from '../components/ui';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

// Months since year 0, so ranges subtract cleanly. "Present" is this month.
const monthIndex = (s: string) => {
  if (/present/i.test(s)) {
    const d = new Date();
    return d.getFullYear() * 12 + d.getMonth();
  }
  const [month, year] = s.trim().split(/\s+/);
  return Number(year) * 12 + MONTHS.indexOf(month);
};

const duration = (months: number) => {
  const y = Math.floor(months / 12);
  const m = months % 12;
  return [y && `${y} yr`, m && `${m} mo`].filter(Boolean).join(' ') || '1 mo';
};

const short = (s: string) => s.replace(/([A-Z][a-z]{2})[a-z]+/, '$1');

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Figures are what a recruiter scans for, so every number is set in white.
const FIGURE = /(\d(?:[\d,.]*\d)?\+?%?(?:\/(?:day|month))?)/g;
const withFigures = (text: string) =>
  text.split(FIGURE).map((part, i) =>
    i % 2 ? <strong key={i} className="font-semibold text-ink">{part}</strong> : part
  );

const ROLES = EXPERIENCE_DATA.map((job) => {
  const [from, to] = job.period.split(/\s*[–-]\s*/);
  const start = monthIndex(from);
  const end = monthIndex(to) + 1; // inclusive of the last month
  return {
    ...job,
    id: `role-${slug(job.company)}`,
    from,
    to,
    months: end - start,
    start,
    end,
    current: /present/i.test(to),
  };
});

const CAREER = Math.max(...ROLES.map((r) => r.end)) - Math.min(...ROLES.map((r) => r.start));

export const Experience: React.FC = () => (
  <section id="experience" aria-labelledby="exp-title" className="shell py-section">
    <SectionHead id="exp-title" title="Experience">
      {duration(CAREER)} across {ROLES.length} roles.
    </SectionHead>

    <ol className="mt-12">
      {ROLES.map((r) => (
        <li key={r.id} id={r.id} className="grid scroll-mt-24 gap-x-12 gap-y-4 border-t border-line py-8 md:grid-cols-[15rem_minmax(0,1fr)]">
          <div>
            <h3 className="t-h3">{r.role}</h3>
            <p className="mt-1 t-body">{r.company}</p>
            <p className="mt-1 t-small text-mute">
              {short(r.from)} {r.current ? 'to now' : `to ${short(r.to)}`}, {duration(r.months)}
              <br />
              {r.location}
            </p>
          </div>
          <ul className="list-disc space-y-2 pl-4 t-body text-mute marker:text-line">
            {r.highlights.map((h) => <li key={h} className="max-w-[65ch]">{withFigures(h)}</li>)}
          </ul>
        </li>
      ))}
    </ol>
  </section>
);
