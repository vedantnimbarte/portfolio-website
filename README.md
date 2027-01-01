# Vedant Nimbarte — portfolio

One main page on a deep navy ground: an intro with two charts, four main
projects as picture cards that open in full and have their own pages,
the rest in a grid, how they join into my own Jarvis, how I work from requirement to delivery, past roles, what I
can help with, and contact details. A floating chat answers questions about the
work, and Cmd-K / Ctrl-K opens a palette that jumps to any section or project.

React 19 + Vite + TypeScript + Tailwind v4. No backend and no API keys. The only
runtime call is Vercel's visitor count, on the live site.

## Develop

```
npm install
npm run dev        # http://localhost:3000
npm run build
npm run preview
```

## How it is put together

- `sections/` - the page, top to bottom: `Hero` (nav and intro), `Work`, `Jarvis`,
  `Process`, `Experience`, `Services`, `Contact`.
- `constants.ts` - all the writing: case studies (`CASES`), the steps
  (`PROCESS`), tools, roles and contact details.
- `components/Screenshot.tsx` - drop a picture at
  `assets/projects/<repo name>.png` (or jpg/webp) and that project shows it.
- `components/graphics.tsx` - the charts and the project drawings. The charts are
  built from `data/`, so they update with it.
- `components/TechIcon.tsx` - brand marks from Simple Icons, with Lucide
  fallbacks for AWS and non-brand skills.
- `components/Assistant.tsx` - the floating chat and the command palette.
- `lib/knowledge.ts` - the assistant's answers. A keyword index **derived** from
  `constants.ts` and `data/projects.json` rather than a second copy of the same
  facts, so it cannot drift and cannot invent an answer. Dev-only assertions at
  the bottom of the file fail loudly if the matcher regresses.
- `hooks/useSite.tsx` - one reducer for chat, palette, transcript and the open
  project modal.
- Design tokens live in `index.css` (`@theme`).

- `sections/ProjectPage.tsx` - `/projects/<slug>`, one page per entry in `CASES`.
  `vite.config.ts` writes its HTML, the sitemap and robots.txt after a build.
- `TESTIMONIALS` and `CONTACT.bookingUrl` in `constants.ts` are empty for now. The
  client quotes and the "Book a call" button show once they are filled in.
- Visitor counts need Web Analytics turned on in the Vercel project.

## Data

`data/projects.json` is a committed snapshot generated from GitHub, including each
repo's language breakdown:

```
npm run fetch:projects      # needs the gh CLI, authenticated
```

`data/github.json` (all-time commit and pull request totals across public repos,
the contribution calendar behind the activity chart, and achievements, which the
page no longer shows) and the badge
images in `assets/github/` come from the public GitHub profile. Achievements have no API, so the script reads
the profile page; the totals come from the search API:

```
npm run fetch:github
```

`.github/workflows/refresh-projects.yml` runs both weekly and commits only when
something changed. The hero portrait is `assets/profile.jpg`.

## Before launch

- Drop a `resume.pdf` into `public/` and set `CONTACT.resumeUrl` in
  `constants.ts`. Until then the resume command answers honestly instead of
  serving a dead link.
