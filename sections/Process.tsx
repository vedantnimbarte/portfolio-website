import React from 'react';
import { PROCESS, SKILLS_DATA, WORKFLOW_TOOLS } from '../constants';
import { SectionHead } from '../components/ui';
import { TechIcon } from '../components/TechIcon';

export const Process: React.FC = () => (
  <section id="process" aria-labelledby="process-title" className="border-y border-line bg-deep">
    <div className="shell py-section">
      <SectionHead id="process-title" title="How I work">
        The same steps for every project, so you always know what happens next.
      </SectionHead>

      <ol className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {PROCESS.map((step, i) => (
          <li key={step.title} className="border-t border-line pt-5">
            <span aria-hidden className="t-small font-semibold tabular-nums text-sun">{i + 1}</span>
            <h3 className="mt-1 t-h3">{step.title}</h3>
            <p className="mt-2 t-body text-mute">{step.text}</p>
          </li>
        ))}
      </ol>

      <h3 className="mt-20 text-2xl font-bold tracking-tight">Tools in my workflow</h3>
      <dl className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-3">
        {WORKFLOW_TOOLS.map((t) => (
          <div key={t.title}>
            <dt className="t-h3">{t.title}</dt>
            <dd className="mt-2 t-body text-mute">{t.text}</dd>
          </div>
        ))}
      </dl>

      <div id="stack" className="mt-20 scroll-mt-24">
        <h3 className="text-2xl font-bold tracking-tight">Languages and technology</h3>
        <dl className="mt-6 divide-y divide-line border-y border-line">
          {SKILLS_DATA.map((group) => (
            <div key={group.title} className="grid gap-2 py-4 sm:grid-cols-[11rem_minmax(0,1fr)]">
              <dt className="t-body font-semibold">{group.title}</dt>
              <dd>
                <ul className="flex flex-wrap gap-x-6 gap-y-2">
                  {group.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-2 t-body text-mute">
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
