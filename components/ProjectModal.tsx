import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, Github, X } from 'lucide-react';
import type { Project } from '../types';
import { CASES } from '../constants';
import { CATEGORY, PROJECTS } from '../lib/projects';
import { projectHref } from '../lib/route';
import { ProjectFacts, Story } from './project';
import { Screenshot } from './Screenshot';
import { Pill } from './ui';
import { EASE } from './motion';
import { useModalLayer } from '../hooks/useModalLayer';

const Page: React.FC<{ p: Project }> = ({ p }) => {
  const study = CASES.find((c) => c.name === p.name);

  return (
    <div className="px-6 pb-8 pt-7 sm:px-10">
      <p className="t-small text-mute">{CATEGORY[p.category]}</p>
      <h2 id="project-modal-title" className="mt-1 pr-12 t-h2">{p.title}</h2>
      <p className="mt-4 max-w-[65ch] t-body text-mute text-pretty">{study?.summary ?? p.description}</p>
      {study && <Story study={study} className="mt-6 gap-5 sm:grid-cols-3" textClass="t-small" />}
      <Screenshot name={p.name} title={p.title} className="mt-6 w-full rounded-xl border border-line" />

      <ProjectFacts p={p} />
    </div>
  );
};

/* ----------------------------------------------------------------- modal */

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (name: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, isOpen, onClose, onNavigate }) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  useModalLayer(isOpen && Boolean(project));

  const i = project ? PROJECTS.findIndex((p) => p.name === project.name) : -1;
  const n = PROJECTS.length;
  const prev = PROJECTS[(i - 1 + n) % n];
  const next = PROJECTS[(i + 1) % n];
  const study = CASES.find((c) => c.name === project?.name);
  const go = (d: 1 | -1) => {
    onNavigate((d === 1 ? next : prev).name);
  };

  // Latest handlers for the key listener, so it binds once per open.
  const keys = useRef({ onClose, go });
  keys.current = { onClose, go };

  // Escape closes, arrows move between projects; focus returns to the opener.
  useEffect(() => {
    if (!isOpen) return;
    opener.current = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        keys.current.onClose();
      } else if (e.key === 'ArrowRight') keys.current.go(1);
      else if (e.key === 'ArrowLeft') keys.current.go(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      opener.current?.focus?.();
    };
  }, [isOpen]);

  // Each project starts from its top.
  useEffect(() => {
    scrollRef.current?.scrollTo(0, 0);
  }, [project]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="scrim"
            data-layer
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 z-[200] bg-deep/85"
          />

          <div key="frame" data-layer className="pointer-events-none fixed inset-0 z-[201] flex items-center justify-center p-3 sm:p-6">
            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              tabIndex={-1}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="card pointer-events-auto relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden focus:outline-none"
            >
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full border border-line bg-navy text-ink transition-colors hover:border-ink"
              >
                <X size={17} aria-hidden />
              </button>

              <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
                <Page p={project} />
              </div>

              <footer className="flex shrink-0 flex-wrap items-center gap-3 border-t border-line bg-deep/40 px-6 py-4 sm:px-10">
                {project.private ? (
                  <span className="t-small text-mute">The code for this one is private.</span>
                ) : (
                  <Pill href={project.githubUrl} target="_blank" rel="noreferrer">
                    <Github size={15} aria-hidden />
                    View source
                  </Pill>
                )}
                {project.homepageUrl && (
                  <Pill href={project.homepageUrl} target="_blank" rel="noreferrer" quiet>
                    <ExternalLink size={15} aria-hidden />
                    Open website
                  </Pill>
                )}

                {study && (
                  <a href={projectHref(study.slug)} className="t-small font-semibold underline decoration-line underline-offset-4 transition-colors hover:decoration-sun">
                    Full page
                  </a>
                )}

                <div className="ml-auto flex items-center gap-2">
                  {project.license && <span className="mr-2 hidden text-xs text-mute sm:inline">{project.license} license</span>}
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label={`Previous project: ${prev.title}`}
                    title={prev.title}
                    className="grid size-10 place-items-center rounded-full border border-line transition-colors hover:border-ink"
                  >
                    <ChevronLeft size={17} aria-hidden />
                  </button>
                  <span className="min-w-[3.5rem] text-center text-xs tabular-nums text-mute">
                    {i + 1} of {n}
                  </span>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label={`Next project: ${next.title}`}
                    title={next.title}
                    className="grid size-10 place-items-center rounded-full border border-line transition-colors hover:border-ink"
                  >
                    <ChevronRight size={17} aria-hidden />
                  </button>
                </div>
              </footer>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};
