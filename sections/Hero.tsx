import React, { useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
import type { SectionId } from '../types';
import { EXPERIENCE_DATA, HERO_DATA, STATS, YEARS } from '../constants';
import github from '../data/github.json';
import portrait from '../assets/profile.jpg';
import { ActivityMap, LanguageBars } from '../components/graphics';
import { Pill } from '../components/ui';
import { EASE } from '../components/motion';
import { goTo, useSite } from '../hooks/useSite';
import { homeHref } from '../lib/route';

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

const LINKS: { id: SectionId; label: string }[] = [
  { id: 'work', label: 'Work' },
  { id: 'jarvis', label: 'Jarvis' },
  { id: 'process', label: 'How I work' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

const jump = (id: SectionId) => (e: React.MouseEvent) => {
  e.preventDefault();
  goTo(id);
};

export const Nav: React.FC = () => {
  const { dispatch } = useSite();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [current, setCurrent] = useState<SectionId | null>(null);
  const [menu, setMenu] = useState(false);
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 240);

    // The current section is the last one whose top has passed 40% down the
    // screen; at the very bottom it's Contact, which may never get that high.
    const line = window.innerHeight * 0.4;
    let at: SectionId | null = null;
    for (const l of LINKS) {
      const top = document.getElementById(l.id)?.getBoundingClientRect().top;
      if (top !== undefined && top <= line) at = l.id;
    }
    if (window.innerHeight + y >= document.documentElement.scrollHeight - 2) at = 'contact';
    setCurrent(at);
  });

  return (
    <motion.header
      animate={{ y: hidden && !menu ? '-100%' : '0%' }}
      transition={{ duration: 0.3, ease: EASE }}
      onKeyDown={(e) => e.key === 'Escape' && setMenu(false)}
      onFocusCapture={() => setHidden(false)}
      className="fixed inset-x-0 top-0 z-[100] border-b border-line bg-navy"
    >
      <div className="shell flex h-16 items-center justify-between gap-4">
        <a href={homeHref('home')} onClick={jump('home')} className="flex items-center gap-3">
          <img src={portrait} alt="" className="size-9 rounded-full object-cover" />
          <span className="leading-tight">
            <span className="block t-small font-semibold">{HERO_DATA.name}</span>
            <span className="block text-xs text-mute">Open to work</span>
          </span>
        </a>

        <nav aria-label="Sections" className="hidden md:block">
          <ul className="flex gap-6">
            {LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={homeHref(l.id)}
                  onClick={jump(l.id)}
                  aria-current={current === l.id ? 'location' : undefined}
                  className={`block py-2 t-small transition-colors hover:text-ink ${current === l.id ? 'text-ink underline decoration-sun decoration-2 underline-offset-8' : 'text-mute'}`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => dispatch({ type: 'PALETTE', open: true })}
            aria-label="Search"
            className="hidden items-center gap-2 rounded-full border border-line p-2.5 t-small text-mute transition-colors hover:border-mute hover:text-ink md:flex lg:px-3 lg:py-2"
          >
            <Search size={15} aria-hidden />
            <kbd className="hidden font-sans text-[11px] lg:inline">{isMac ? '⌘K' : 'Ctrl K'}</kbd>
          </button>
          <Pill href="#contact" onClick={jump('contact')}>Let&apos;s talk</Pill>
          <button
            type="button"
            onClick={() => setMenu(!menu)}
            aria-expanded={menu}
            aria-controls="phone-menu"
            aria-label={menu ? 'Close menu' : 'Open menu'}
            className="grid size-11 place-items-center rounded-full border border-line transition-colors hover:border-ink md:hidden"
          >
            {menu ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
          </button>
        </div>
      </div>
      {menu && (
        <nav id="phone-menu" aria-label="Sections" className="border-t border-line md:hidden">
          <ul className="shell divide-y divide-line py-1">
            {LINKS.map((l) => (
              <li key={l.id}>
                <a href={homeHref(l.id)} onClick={(e) => { setMenu(false); jump(l.id)(e); }} className="block py-3.5 t-body font-semibold">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => { setMenu(false); dispatch({ type: 'PALETTE', open: true }); }}
                className="flex w-full items-center gap-2 py-3.5 t-body text-mute"
              >
                <Search size={16} aria-hidden /> Search this site
              </button>
            </li>
          </ul>
        </nav>
      )}
    </motion.header>
  );
};

const count = (v: number) => v.toLocaleString('en-US');
const USERS = STATS.find((s) => s.label === 'Daily Users')?.value;

const FACTS = [
  { value: `${YEARS}`, label: 'years of experience' },
  { value: USERS, label: `users a day at ${EXPERIENCE_DATA[0].company}` },
  { value: count(github.mergedPullRequests), label: 'pull requests merged' },
  { value: count(github.commits), label: 'public commits' },
];

export const Hero: React.FC = () => (
  <section id="home" className="shell pt-32 sm:pt-40">
    <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_16rem] lg:gap-16">
      <div>
        <h1 className="t-hero text-balance">{HERO_DATA.headline}</h1>
        <p className="mt-6 max-w-xl t-lead text-mute">{HERO_DATA.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Pill href="#work" onClick={jump('work')}>See my work</Pill>
          <Pill href="#process" onClick={jump('process')} quiet>How I work</Pill>
        </div>
      </div>
      <img
        src={portrait}
        alt={`Illustrated portrait of ${HERO_DATA.name}`}
        width={460}
        height={460}
        fetchPriority="high"
        className="order-first w-32 rounded-3xl md:order-none md:w-full"
      />
    </div>

    <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-y border-line py-8 md:grid-cols-4">
      {FACTS.map((f) => (
        <div key={f.label} className="flex flex-col-reverse justify-end">
          <dt className="mt-1 t-small text-mute">{f.label}</dt>
          <dd className="text-3xl font-bold tracking-tight tabular-nums">{f.value}</dd>
        </div>
      ))}
    </dl>

    <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
      <ActivityMap />
      <LanguageBars />
    </div>
  </section>
);
