import React, { useEffect, useState } from 'react';
import { ArrowUp, CalendarDays, Check, Copy, Download, Github, Linkedin } from 'lucide-react';
import { CONTACT, HERO_DATA } from '../constants';
import { Pill } from '../components/ui';
import { goTo } from '../hooks/useSite';

const useLocalTime = () => {
  const fmt = () =>
    new Date().toLocaleTimeString('en-GB', { timeZone: CONTACT.timeZone, hour: '2-digit', minute: '2-digit' });
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const t = window.setInterval(() => setTime(fmt()), 30_000);
    return () => clearInterval(t);
  }, []);
  return time;
};

const social =
  'flex items-center gap-2 rounded-full border border-line px-4 py-2.5 t-small transition-colors hover:border-ink';

/** Copies the address; the label swaps to a confirmation for a moment. */
const CopyEmail: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Non-secure context or denied permission: fall back to the mail client.
      window.location.href = `mailto:${CONTACT.email}`;
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? 'Email address copied' : 'Copy email address'}
      className="grid size-11 shrink-0 place-items-center rounded-full border border-line transition-colors hover:border-ink"
    >
      {copied ? <Check size={17} aria-hidden className="text-[#4ade80]" /> : <Copy size={17} aria-hidden />}
    </button>
  );
};

export const Contact: React.FC = () => {
  const time = useLocalTime();
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line bg-deep">
      <div className="shell pt-section">
        <h2 id="contact-title" className="t-h2">Let&apos;s work together</h2>
        <p className="mt-4 max-w-xl t-lead text-mute">
          I&apos;m open to full-time, contract and consulting work. Tell me what you want to build.
        </p>

        <div className="mt-8 flex items-center gap-3">
          <a
            href={`mailto:${CONTACT.email}`}
            className="min-w-0 text-[clamp(1.1rem,3vw,1.75rem)] font-bold leading-tight tracking-tight underline decoration-line decoration-2 underline-offset-[0.25em] transition-colors hover:decoration-sun"
          >
            {/* Wraps only after the @, never mid-word. */}
            {CONTACT.email.split('@')[0]}@<wbr />{CONTACT.email.split('@')[1]}
          </a>
          <CopyEmail />
        </div>

        {CONTACT.bookingUrl && (
          <Pill href={CONTACT.bookingUrl} target="_blank" rel="noreferrer" className="mt-6">
            <CalendarDays size={15} aria-hidden /> Book a call
          </Pill>
        )}

        <ul className="mt-6 flex flex-wrap gap-3">
          {CONTACT.resumeUrl && (
            <li>
              <a href={CONTACT.resumeUrl} download className={social}>
                <Download size={15} aria-hidden />
                Download CV
              </a>
            </li>
          )}
          <li>
            <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className={social}>
              <Linkedin size={15} aria-hidden />
              LinkedIn
            </a>
          </li>
          <li>
            <a href={CONTACT.github} target="_blank" rel="noreferrer" className={social}>
              <Github size={15} aria-hidden />
              GitHub
            </a>
          </li>
        </ul>

        <p className="mt-6 t-small text-mute">
          It&apos;s <span className="tabular-nums text-ink">{time}</span> in {CONTACT.location.split(',')[0]}, India.
        </p>

        <footer className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-line pb-24 pt-6 t-small text-mute">
          <p>© {new Date().getFullYear()} {HERO_DATA.name}</p>
          <button type="button" onClick={() => goTo('home')} className="flex items-center gap-2 py-2 transition-colors hover:text-ink">
            Back to top
            <ArrowUp size={14} aria-hidden />
          </button>
        </footer>
      </div>
    </section>
  );
};
