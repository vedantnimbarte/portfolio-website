import React, { useEffect, useRef, useState } from 'react';
import { Bell, Brain, Hammer, Mic, RotateCcw, ShieldCheck } from 'lucide-react';
import { useInView, useReducedMotion } from 'framer-motion';
import { JARVIS } from '../constants';
import { SectionHead } from '../components/ui';

// One picture per step, in the order of JARVIS.steps.
const ICONS = [Mic, Brain, Hammer, ShieldCheck, Bell];
const LAST = JARVIS.steps.length - 1;
const STEP_MS = 1100;

/** One request, followed from asking to done. It plays once when it comes into view. */
export const Jarvis: React.FC = () => {
  const flow = useRef<HTMLOListElement>(null);
  const seen = useInView(flow, { once: true, amount: 0.4 });
  const still = useReducedMotion();
  // null: everything is lit, as before it plays and for people who want less motion.
  const [step, setStep] = useState<number | null>(null);

  useEffect(() => {
    if (seen && !still) setStep(0);
  }, [seen, still]);

  useEffect(() => {
    if (step === null || step >= LAST) return;
    const t = window.setTimeout(() => setStep(step + 1), STEP_MS);
    return () => clearTimeout(t);
  }, [step]);

  const reached = step ?? LAST;

  return (
    <section id="jarvis" aria-labelledby="jarvis-title" className="border-t border-line bg-deep">
      <div className="shell py-section">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead id="jarvis-title" title="My own Jarvis">{JARVIS.intro}</SectionHead>
          {!still && (
            <button
              type="button"
              onClick={() => setStep(0)}
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 t-small font-semibold transition-colors hover:border-ink"
            >
              <RotateCcw size={14} aria-hidden /> Play again
            </button>
          )}
        </div>

        <p className="mt-10 t-small text-mute">An example: one request, from asking to done</p>
        <ol ref={flow} className="mt-5 grid lg:grid-cols-5 lg:gap-x-5">
          {JARVIS.steps.map((s, i) => {
            const Icon = ICONS[i];
            const lit = i <= reached;
            return (
              <li key={s.title} className="relative flex gap-4 pb-7 last:pb-0 lg:block lg:pb-0">
                {/* The line to the next step: down on a phone, across on a wide screen. */}
                {i < LAST && (
                  <span aria-hidden className="absolute bottom-0 left-[1.3125rem] top-11 w-0.5 bg-line lg:-right-5 lg:bottom-auto lg:left-11 lg:top-[1.3125rem] lg:h-0.5 lg:w-auto">
                    <span
                      className={`block size-full origin-top bg-blue transition-transform duration-700 lg:origin-left ${i < reached ? '' : 'scale-y-0 lg:scale-x-0 lg:scale-y-100'}`}
                    />
                  </span>
                )}
                <span
                  aria-hidden
                  className={`relative grid size-11 shrink-0 place-items-center rounded-full border transition-colors duration-500 ${
                    !lit ? 'border-line bg-panel text-mute' : i === LAST ? 'border-sun bg-sun text-navy' : 'border-blue bg-blue text-ink'
                  }`}
                >
                  {Icon && <Icon size={19} />}
                </span>
                <div className="lg:mt-4">
                  <h3 className="t-h3">{s.title}</h3>
                  <p className="mt-1.5 t-small text-mute">{s.text}</p>
                  <p className="mt-2 t-small font-semibold">{s.by}</p>
                </div>
              </li>
            );
          })}
        </ol>

        <h3 className="mt-14 t-h3">Where it stands today</h3>
        <p className="mt-1 t-small text-mute">{JARVIS.status}</p>
        <ul className="mt-5 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {JARVIS.parts.map((p) => (
            <li key={p.name} className="flex items-baseline justify-between gap-4 border-t border-line py-3 t-small">
              <span><span className="font-semibold">{p.name}</span> <span className="text-mute">{p.job}</span></span>
              <span className="flex shrink-0 items-center gap-2">
                <span aria-hidden className={`size-2 rounded-full ${p.state === 'Early' ? 'border border-mute' : 'bg-blue'}`} />
                {p.state}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
