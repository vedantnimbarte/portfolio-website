// Generates data/projects.json from GitHub via the `gh` CLI.
// Run locally after you push new work:  npm run fetch:projects
// The output JSON is committed, so Vercel builds need no gh auth.
//
// Hand-picked; the site sorts them by last push. Add `title` to override the
// display name, `blurb` to fill in an empty GitHub description and `category`
// when the guess is wrong.
//
// A repo the current login can't see (private ones, in the weekly workflow)
// keeps the data already committed instead of failing the run.

import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const OWNER = 'vedantnimbarte';

const FEATURED = [
  { repo: 'oprevia', title: 'Oprevia' },
  { repo: 'IRA' },
  { repo: 'justdeploy', title: 'JustDeploy', category: 'systems' },
  { repo: 'mcp-gateway', title: 'MCP Gateway', category: 'ai' },
  { repo: 'osprey-linux', title: 'Osprey Linux', category: 'systems' },
  { repo: 'Arc' },
  { repo: 'dlm', title: 'DLM' },
  { repo: 'Wingman' },
  { repo: 'kortex-memory', title: 'Kortex' },
  { repo: 'Aegis' },
  { repo: 'zero', title: 'Zero' },
  { repo: 'clifi', title: 'CLIFi' },
  { repo: 'Echo', title: 'SayEcho' },
  { repo: 'ROCm-Studio', title: 'ROCm Studio' },
  { repo: 'Arc-Data-Factory', title: 'Arc Data Factory' },
];

const gh = (args) =>
  execFileSync('gh', args, { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });

// Low-signal language detections to keep out of the tech chips.
const NOISE = new Set([
  'CSS', 'SCSS', 'HTML', 'Shell', 'PowerShell', 'Batchfile', 'Makefile',
  'Mako', 'Go Template', 'Dockerfile', 'Ruby', 'JavaScript',
]);

// One best-fit bucket per project for the filter bar. Priority order matters.
function categorize({ description }) {
  const d = description.toLowerCase();
  if (/\b(desktop|tauri|gui|keyboard|studio|app for|mission control)\b/.test(d)) return 'apps';
  if (/\b(browser|rendering engine|from scratch|ratatui|terminal-native|finance)\b/.test(d)) return 'systems';
  if (/\b(llm|inference|agent|model|ml|training|dataset|transformer|whisper|asr|memory|pentest|generative)\b/.test(d)) return 'ai';
  return 'systems';
}

function fetchRepo({ repo, title, blurb, category }) {
  const meta = JSON.parse(
    gh([
      'repo', 'view', `${OWNER}/${repo}`,
      '--json', 'name,description,stargazerCount,primaryLanguage,repositoryTopics,url,homepageUrl,updatedAt,isPrivate',
    ])
  );

  // Language sizes for the bar, plus the activity the project modal shows:
  // commits on the default branch, latest release, start date and last push.
  const DETAIL = `query($owner:String!,$name:String!){repository(owner:$owner,name:$name){
    forkCount createdAt pushedAt licenseInfo{spdxId}
    defaultBranchRef{target{... on Commit{history{totalCount}}}}
    latestRelease{tagName publishedAt}
    languages(first:10,orderBy:{field:SIZE,direction:DESC}){totalSize edges{size node{name color}}}}}`;
  const detail =
    JSON.parse(gh(['api', 'graphql', '-f', `query=${DETAIL}`, '-f', `owner=${OWNER}`, '-f', `name=${repo}`]))
      .data.repository;
  const { totalSize = 0, edges = [] } = detail.languages ?? {};
  const languages = edges.map((e) => e.node.name);

  // Under 1% folds into "Other", the way GitHub's own bar reads at a glance.
  const breakdown = [];
  let other = 0;
  for (const e of edges) {
    const percent = totalSize ? (e.size / totalSize) * 100 : 0;
    if (percent < 1) other += percent;
    else breakdown.push({ name: e.node.name, color: e.node.color ?? '#8b949e', percent: Math.round(percent * 10) / 10 });
  }
  if (other >= 0.1) breakdown.push({ name: 'Other', color: '#8b949e', percent: Math.round(other * 10) / 10 });

  const language = meta.primaryLanguage?.name ?? null;
  const topics = (meta.repositoryTopics ?? []).map((t) => t.name);

  // tech chips: primary language first, then other meaningful languages, then topics — deduped
  const tech = [...new Set([language, ...languages, ...topics].filter(Boolean))]
    .filter((t) => t === language || !NOISE.has(t))
    .slice(0, 6);

  const project = {
    name: meta.name,
    title: title ?? meta.name,
    description: (meta.description || blurb || '').trim(),
    tech,
    language,
    stars: meta.stargazerCount ?? 0,
    updatedAt: meta.updatedAt,
    githubUrl: meta.url,
    // Only a real deployment counts; a homepage pointing back at GitHub isn't one.
    homepageUrl: meta.homepageUrl && !/github\.com/i.test(meta.homepageUrl) ? meta.homepageUrl : null,
    topics,
    languages: breakdown,
    private: meta.isPrivate ?? false,
    commits: detail.defaultBranchRef?.target?.history?.totalCount ?? 0,
    forks: detail.forkCount ?? 0,
    createdAt: detail.createdAt,
    pushedAt: detail.pushedAt,
    // NOASSERTION means GitHub couldn't identify the licence; show nothing.
    license: detail.licenseInfo && detail.licenseInfo.spdxId !== 'NOASSERTION' ? detail.licenseInfo.spdxId : null,
    release: detail.latestRelease
      ? { tag: detail.latestRelease.tagName, publishedAt: detail.latestRelease.publishedAt }
      : null,
  };
  project.category = category ?? categorize(project);
  return project;
}

console.log(`Fetching ${FEATURED.length} repos from github.com/${OWNER} …`);
const outDir = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'data');
const outFile = resolve(outDir, 'projects.json');
const saved = JSON.parse(readFileSync(outFile, 'utf8'));

const projects = FEATURED.map((f) => {
  let p;
  try {
    p = fetchRepo(f);
  } catch (e) {
    p = saved.find((s) => s.name === f.repo && s.private);
    if (!p) throw e;
    console.log(`  - ${p.title}: not visible to this login, kept the saved data`);
    return p;
  }
  console.log(`  ✓ ${p.title} — ${p.stars}★ ${p.language ?? '—'} [${p.category}]`);
  return p;
});

// self-check: every featured repo resolved with the fields the UI relies on
for (const p of projects) {
  if (!p.name || !p.description || !p.githubUrl || !Array.isArray(p.tech) || !Array.isArray(p.languages)
      || !Number.isInteger(p.commits) || !p.createdAt || !p.pushedAt) {
    throw new Error(`Incomplete project data for "${p.name || '?'}": ${JSON.stringify(p)}`);
  }
}
if (projects.length !== FEATURED.length) {
  throw new Error(`Expected ${FEATURED.length} projects, got ${projects.length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, JSON.stringify(projects, null, 2) + '\n');
console.log(`Wrote ${projects.length} projects → ${outFile}`);
