import React from 'react';
import { ClipboardList, Hammer, Handshake, MessageCircleQuestion, Search, ShieldCheck } from 'lucide-react';
import { PROCESS, SKILLS_DATA, WORKFLOW_TOOLS } from '../constants';
import { SectionHead } from '../components/ui';
import { TechIcon } from '../components/TechIcon';

// One picture per step, in the order of PROCESS.
const ICONS = [MessageCircleQuestion, Search, Handshake, ClipboardList, Hammer, ShieldCheck];

export const Process: React.FC = () => (
  <section id="process" aria-labelledby="process-title" className="border-y border-line">
    <div className="shell py-section">
      <SectionHead id="process-title" title="How I work">
        The same steps for every project, so you always know what happens next.
      </SectionHead>

      <ol className="mt-12 grid gap-x-10 gap-y-6 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-3">
        {PROCESS.map((step, i) => {
          const Icon = ICONS[i];
          return (
            <li key={step.title} className="flex gap-4 sm:block">
              {/* The line runs on to the next step, and stops at the last one. */}
              <div aria-hidden className="flex shrink-0 items-center gap-3 self-start">
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line bg-panel text-sun">
                  {Icon && <Icon size={19} />}
                </span>
                {i < PROCESS.length - 1 && <span className="hidden h-px flex-1 bg-line sm:-mr-7 sm:block" />}
              </div>
              <div>
                <h3 className="t-h3 sm:mt-4">{i + 1}. {step.title}</h3>
                <p className="mt-1 t-small text-mute sm:mt-2 sm:text-base">{step.text}</p>
              </div>
            </li>
          );
        })}
      </ol>

      <h3 className="mt-14 text-2xl font-bold tracking-tight">Tools in my workflow</h3>
      <dl className="mt-5 grid gap-x-10 gap-y-4 md:grid-cols-3">
        {WORKFLOW_TOOLS.map((t) => (
          <div key={t.title}>
            <dt className="t-h3">{t.title}</dt>
            <dd className="mt-1 t-small text-mute">{t.text}</dd>
          </div>
        ))}
      </dl>

      <div id="stack" className="mt-14 scroll-mt-24">
        <h3 className="text-2xl font-bold tracking-tight">Languages and technology</h3>
        <dl className="mt-6 divide-y divide-line border-y border-line">
          {SKILLS_DATA.map((group) => (
            <div key={group.title} className="grid gap-1.5 py-3 sm:gap-2 sm:py-4 sm:grid-cols-[11rem_minmax(0,1fr)]">
              <dt className="t-body font-semibold">{group.title}</dt>
              <dd>
                <ul className="flex flex-wrap gap-x-4 gap-y-1 sm:gap-x-6 sm:gap-y-2">
                  {group.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-1.5 t-small text-mute sm:gap-2 sm:text-base">
                      <TechIcon name={skill} size={15} />
                      {skill}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);
