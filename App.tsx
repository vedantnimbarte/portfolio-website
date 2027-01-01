import React, { Suspense, lazy, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { SiteProvider, useSite } from './hooks/useSite';
import { Hero, Nav } from './sections/Hero';
import { Work } from './sections/Work';
import { Jarvis } from './sections/Jarvis';
import { Process } from './sections/Process';
import { Experience } from './sections/Experience';
import { Services } from './sections/Services';
import { Contact } from './sections/Contact';
import { Testimonials } from './sections/Testimonials';
import { ProjectPage } from './sections/ProjectPage';
import { CASES } from './constants';
import { PROJECTS } from './lib/projects';
import { openSlug } from './lib/route';

// Overlays aren't on the first screen, so they load in their own chunk.
const ProjectModal = lazy(() => import('./components/ProjectModal').then((m) => ({ default: m.ProjectModal })));
const ChatWidget = lazy(() => import('./components/Assistant').then((m) => ({ default: m.ChatWidget })));
const CommandPalette = lazy(() => import('./components/Assistant').then((m) => ({ default: m.CommandPalette })));

const Home: React.FC = () => {
  // A link such as /#work arrives before React has drawn the section.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);
  return (
    <>
      <Hero />
      <Work />
      <Jarvis />
      <Process />
      <Experience />
      <Testimonials />
      <Services />
    </>
  );
};

const Page: React.FC = () => {
  const { project, dispatch } = useSite();
  const study = CASES.find((c) => c.slug === openSlug());

  // Cmd-K / Ctrl-K opens the palette. preventDefault is not optional: Chrome
  // sends Ctrl-K to the address bar and Firefox opens quick-find.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement;
      const typing =
        el instanceof HTMLElement &&
        (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        dispatch({ type: 'PALETTE', open: true });
      } else if (e.key === '/' && !typing) {
        e.preventDefault();
        dispatch({ type: 'PALETTE', open: true });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [dispatch]);

  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        {study ? <ProjectPage study={study} /> : <Home />}
        <Contact />
      </main>

      <Suspense fallback={null}>
      <ChatWidget />
      <CommandPalette />
      <ProjectModal
        project={PROJECTS.find((p) => p.name === project) ?? null}
        isOpen={Boolean(project)}
        onClose={() => dispatch({ type: 'CLOSE_PROJECT' })}
        onNavigate={(name) => dispatch({ type: 'OPEN_PROJECT', name })}
      />
      </Suspense>
    </MotionConfig>
  );
};

const App: React.FC = () => (
  <SiteProvider>
    <Page />
  </SiteProvider>
);

export default App;
