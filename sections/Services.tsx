import React from 'react';
import { CAPABILITIES } from '../constants';
import { SectionHead } from '../components/ui';

export const Services: React.FC = () => (
  <section id="services" aria-labelledby="services-title" className="border-t border-line">
    <div className="shell py-section">
      <SectionHead id="services-title" title="What I can help with" />
      <ul className="mt-10 grid gap-5 md:grid-cols-3">
        {CAPABILITIES.map(({ title, description, icon: Icon }) => (
          <li key={title} className="card p-6">
            <Icon size={22} className="text-sun" aria-hidden />
            <h3 className="mt-4 t-h3">{title}</h3>
            <p className="mt-2 t-body text-mute">{description}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
