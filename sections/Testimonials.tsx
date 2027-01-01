import React from 'react';
import { TESTIMONIALS } from '../constants';
import { SectionHead } from '../components/ui';

/** Hidden until constants.ts has real quotes from real people. */
export const Testimonials: React.FC = () =>
  TESTIMONIALS.length === 0 ? null : (
    <section id="testimonials" aria-labelledby="testimonials-title" className="border-t border-line">
      <div className="shell py-section">
        <SectionHead id="testimonials-title" title="What clients say" />
        <ul className="mt-10 grid gap-5 md:grid-cols-[repeat(auto-fit,minmax(18rem,1fr))]">
          {TESTIMONIALS.map((t) => (
            <li key={t.name}>
              <figure className="card flex h-full flex-col p-6">
                <blockquote className="t-body">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-auto pt-5 t-small">
                  <span className="block font-semibold">{t.name}</span>
                  <span className="text-mute">{t.role}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
