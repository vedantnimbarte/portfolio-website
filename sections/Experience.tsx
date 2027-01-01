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

const START = Math.min(...ROLES.map((r) => r.start));
const END = Math.max(...ROLES.map((r) => r.end));
const CAREER = END - START;
const at = (month: number) => `${((month - START) / CAREER) * 100}%`;
const YEAR_MARKS = Array.from({ length: Math.ceil(END / 12) - Math.ceil(START / 12) }, (_, i) => Math.ceil(START / 12) + i)
  // No room for a label at the very end.
  .filter((y) => (y * 12 - START) / CAREER < 0.9);

/* The roles to scale, oldest first. Each bar jumps to its role below. */
const Timeline: React.FC = () => (
  <div className="relative mt-10 pb-7">
    {YEAR_MARKS.map((y) => (
      <span key={y} aria-hidden className="absolute inset-y-0 border-l border-line" style={{ left: at(y * 12) }}>
        <span className="absolute bottom-0 left-1.5 text-xs tabular-nums text-mute">{y}</span>
      </span>
    ))}
    <ol className="relative space-y-2.5 py-1">
      {[...ROLES].reverse().map((r) => {
        // A bar that starts late has its name on the left, where there is room.
        const late = (r.start - START) / CAREER > 0.4;
        return (
          <li key={r.id} className="flex h-9 items-center" style={late ? { paddingRight: `calc(100% - ${at(r.end)})`, justifyContent: 'flex-end' } : { paddingLeft: at(r.start) }}>
            <a
              href={`#${r.id}`}
              className={`group flex min-w-0 items-center gap-3 t-small ${late ? 'flex-row-reverse text-right' : ''}`}
              style={{ width: late ? '100%' : undefined, flexGrow: 1 }}
            >
              <span
                aria-hidden
                className={`h-4 shrink-0 rounded transition-colors group-hover:bg-sun ${r.current ? 'bg-blue' : 'bg-[#3d5a94]'}`}
                style={{ width: `${(r.months / (late ? r.end - START : END - r.start)) * 100}%` }}
              />
              <span className="bg-navy px-1 leading-tight">
                <span className="font-semibold">{r.company}</span>{' '}
                <span className="whitespace-nowrap text-mute">{duration(r.months)}</span>
              </span>
            </a>
          </li>
        );
      })}
    </ol>
  </div>
);

export const Experience: React.FC = () => (
  <section id="experience" aria-labelledby="exp-title" className="shell py-section">
    <SectionHead id="exp-title" title="Experience">
      {duration(CAREER)} across {ROLES.length} roles.
    </SectionHead>

    <Timeline />

    <ol className="mt-10">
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
