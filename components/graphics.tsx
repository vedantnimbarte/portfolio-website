import React from 'react';
import { Check, RotateCcw } from 'lucide-react';
import github from '../data/github.json';
import { PROJECTS } from '../lib/projects';
import { find } from './Screenshot';

/* ------------------------------------------------------------ hero charts */

const DAY = 86_400_000;
const WEEKS = 27;
// One blue, brighter for busier days.
const LEVELS = ['#1a2540', '#1a4a9a', '#146ef5', '#5c9dff', '#b3d1ff'];
const WORDS = ['no activity', 'light', 'moderate', 'busy', 'very busy'];

// The last weeks of the GitHub calendar, cut so every column starts on a Sunday.
const first = Date.parse(github.calendar.start);
const total = github.calendar.levels.length;
const lastDay = new Date(first + (total - 1) * DAY).getUTCDay();
const shown = Math.min(total, (WEEKS - 1) * 7 + lastDay + 1);
const DAYS = [...github.calendar.levels].slice(-shown).map((level, i) => ({
  level: Number(level),
  date: new Date(first + (total - shown + i) * DAY),
}));
const utc = (d: Date, options: Intl.DateTimeFormatOptions) =>
  d.toLocaleDateString('en-GB', { ...options, timeZone: 'UTC' });
const RANGE = [DAYS[0], DAYS[DAYS.length - 1]].map((d) => utc(d.date, { month: 'short', year: 'numeric' })).join(' to ');
const ACTIVE = DAYS.filter((d) => d.level > 0).length;
const SUMMARY = `Active on ${ACTIVE} of ${DAYS.length} days, ${RANGE}`;
// A month is named above the column that holds its first day.
const MONTHS = DAYS.flatMap((d, i) =>
  d.date.getUTCDate() === 1 ? [{ week: Math.floor(i / 7), name: utc(d.date, { month: 'short' }) }] : []
).filter((m) => m.week < WEEKS - 1);

export const ActivityMap: React.FC = () => (
  <figure className="card flex flex-col p-5 sm:p-6">
    <figcaption>
      <h2 className="t-h3">My activity on GitHub</h2>
      <p className="mt-1 t-small text-mute">{SUMMARY}</p>
    </figcaption>
    <svg viewBox={`0 0 ${WEEKS * 14 - 2} 114`} role="img" aria-label={SUMMARY} className="mt-5 w-full">
      {MONTHS.map((m) => (
        <text key={m.name} x={m.week * 14} y={9} fontSize={10} className="fill-mute">{m.name}</text>
      ))}
      {DAYS.map((d, i) => (
        <rect key={i} x={Math.floor(i / 7) * 14} y={18 + (i % 7) * 14} width={12} height={12} rx={3} fill={LEVELS[d.level]}>
          <title>{`${utc(d.date, { day: 'numeric', month: 'short', year: 'numeric' })}: ${WORDS[d.level]}`}</title>
        </rect>
      ))}
    </svg>
    <p aria-hidden className="mt-auto flex items-center justify-end gap-1 pt-4 text-xs text-mute">
      <span className="mr-1">Less</span>
      {LEVELS.map((c) => <span key={c} className="size-2.5 rounded-[3px]" style={{ background: c }} />)}
      <span className="ml-1">More</span>
    </p>
  </figure>
);

// Each project counts once, under its largest language.
const MAIN = Object.entries(
  PROJECTS.reduce<Record<string, string[]>>((all, p) => {
    const name = p.languages[0]?.name;
    if (name) (all[name] ??= []).push(p.title);
    return all;
  }, {})
).sort((a, b) => b[1].length - a[1].length);

export const LanguageBars: React.FC = () => (
  <figure className="card p-5 sm:p-6">
    <figcaption>
      <h2 className="t-h3">What I build with</h2>
      <p className="mt-1 t-small text-mute">My {PROJECTS.length} projects, by main language</p>
    </figcaption>
    <dl className="mt-5 space-y-4">
      {MAIN.map(([name, titles]) => (
        <div key={name} title={titles.join(', ')} className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-center t-small">
          <dt>{name}</dt>
          <dd className="flex items-center gap-2.5">
            <span
              aria-hidden
              className="h-4 rounded-r bg-blue"
              style={{ width: `${(titles.length / MAIN[0][1].length) * 88}%` }}
            />
            <span className="tabular-nums">{titles.length}</span>
          </dd>
        </div>
      ))}
    </dl>
  </figure>
);

/* ---------------------------------------------------------- project covers
   One small picture per featured project, showing its main idea. Facts come
   from CASES in constants.ts. */

const chip = 'rounded-lg border border-line bg-panel px-2.5 py-2 text-xs font-medium sm:px-3';

const WingmanCover = () => (
  <div className="w-full max-w-md">
    <div className="flex items-center">
      {['Edit', 'Build', 'Tests', 'Checks'].map((step) => (
        <React.Fragment key={step}>
          <span className={chip}>{step}</span>
          <span className="h-px min-w-2 flex-1 bg-mute/60" />
        </React.Fragment>
      ))}
      <span className="flex items-center gap-1 rounded-lg bg-sun px-2.5 py-2 text-xs font-semibold text-navy sm:px-3">
        <Check size={13} strokeWidth={3} /> Done
      </span>
    </div>
    <div className="ml-5 mr-[22%] h-5 rounded-b-lg border border-t-0 border-blue" />
    <p className="mr-[17%] mt-2 flex items-center justify-center gap-1.5 text-xs text-mute">
      <RotateCcw size={12} /> Something fails? Back to work.
    </p>
  </div>
);

const KortexCover = () => (
  <div className="flex w-full max-w-md items-center">
    <div className="flex flex-col gap-2">
      {['Claude Code', 'Codex', 'OpenCode'].map((a) => <span key={a} className={`${chip} text-center`}>{a}</span>)}
    </div>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-28 min-w-8 flex-1" fill="none">
      {[16, 50, 84].map((y) => (
        <path key={y} d={`M0 ${y} C50 ${y} 50 50 100 50`} stroke="var(--color-blue)" strokeWidth={2} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
    <div className="rounded-xl border border-blue bg-panel px-4 py-3.5">
      <p className="text-sm font-semibold">Shared memory</p>
      {[85, 60, 72].map((w) => <span key={w} className="mt-2 block h-1.5 rounded-full bg-line" style={{ width: `${w}%` }} />)}
    </div>
  </div>
);

// Tokens per second, low to high. The lighter end of a bar is the range.
const SPEED = [
  { label: 'Before', low: 21, high: 27 },
  { label: 'Compressed', low: 79, high: 87 },
];
const DlmCover = () => (
  <div className="w-full max-w-md">
    <p className="text-xs text-mute">Tokens per second, 1.5B model on a 4 GB card</p>
    {SPEED.map((s) => (
      <div key={s.label} className="mt-4 grid grid-cols-[5.5rem_minmax(0,1fr)] items-center text-xs">
        <span>{s.label}</span>
        <span className="flex items-center">
          <span className="h-5 bg-blue" style={{ width: `${s.low}%` }} />
          <span className="h-5 rounded-r bg-[#5c9dff]" style={{ width: `${s.high - s.low}%` }} />
          <span className="ml-2 whitespace-nowrap text-sm font-semibold">{s.low}–{s.high}</span>
        </span>
      </div>
    ))}
  </div>
);

const COVERS: Record<string, React.FC> = {
  Wingman: WingmanCover,
  'kortex-memory': KortexCover,
  dlm: DlmCover,
};

/** A project's drawing, or the top of its screenshot if it has no drawing. */
export const Cover: React.FC<{ name: string; large?: boolean }> = ({ name, large = false }) => {
  const Art = COVERS[name];
  const shot = find(name);
  return (
    <div aria-hidden className={`flex items-center justify-center overflow-hidden bg-deep ${large ? 'h-56 sm:h-96 sm:[&>div]:scale-150' : 'h-44 rounded-t-[calc(1rem-1px)] border-b border-line'}`}>
      {Art
        ? <div className="flex w-full justify-center px-5"><Art /></div>
        : shot && <img src={shot} alt="" loading="lazy" className="size-full object-cover object-top" />}
    </div>
  );
};

/** Share of code per language, as one thin bar. The text beside it names them. */
export const LanguageStrip: React.FC<{ languages: { name: string; color: string; percent: number }[] }> = ({ languages }) => (
  <span aria-hidden className="flex h-1.5 gap-0.5 overflow-hidden rounded-full">
    {languages.map((l) => (
      <span key={l.name} title={`${l.name} ${l.percent}%`} style={{ flexGrow: l.percent, flexBasis: 0, background: l.color }} />
    ))}
  </span>
);
