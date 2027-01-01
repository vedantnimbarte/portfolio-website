import { Experience, SkillCategory, Stat, FeatureBlock } from './types';
import { Cpu, Cloud, GitBranch } from 'lucide-react';

export const HERO_DATA = {
  name: "Vedant Nimbarte",
  title: "Senior Full Stack Developer",
  subtitle: "Architecting scalable cloud systems, building AI-native tools, and shipping high-performance software from the browser to the metal.",
  intro: "I build web applications, AI tools and cloud systems, from the first conversation about what you need to running it in production.",
  location: "Surat, Gujarat, India",
  email: "vedantnimbarteofficial@gmail.com",
  github: "https://github.com/vedantnimbarte",
};

export const EXPERIENCE_DATA: Experience[] = [
  {
    role: "Senior Full Stack Developer",
    company: "Cloudairy",
    period: "April 2024 – Present",
    location: "Surat",
    highlights: [
      "Architected MERN applications supporting 10,000+ daily users with 99.9% uptime.",
      "Reduced API response time by 40% through optimized database indexing and caching strategies.",
      "Integrated OpenAI API handling 50,000+ calls/month for generative features.",
      "Improved code quality by 35% and reduced production bugs by 45% via strict CI/CD pipelines.",
      "Delivered 15+ critical features per quarter while mentoring junior developers."
    ]
  },
  {
    role: "Full Stack Developer (Freelance)",
    company: "Self-Employed",
    period: "March 2023 – April 2024",
    location: "Remote",
    highlights: [
      "Built a video processing microservice handling 1,000+ videos/day, reducing processing time by 60%.",
      "Engineered a Kafka-based messaging system processing 100,000+ messages/day with 99.5% uptime.",
      "Led a remote team of 5 developers, delivering 8 client projects with 100% satisfaction rates.",
      "Implemented comprehensive monitoring solutions for distributed systems."
    ]
  },
  {
    role: "Senior React Developer",
    company: "SAMP Technologies LLP",
    period: "December 2021 – March 2023",
    location: "Surat",
    highlights: [
      "Led a frontend team of 10, achieving 35% faster application load times.",
      "Delivered 12+ projects for a user base exceeding 20,000.",
      "Streamlined onboarding processes, reducing ramp-up time for junior devs by 40%."
    ]
  },
  {
    role: "NodeJS & React JS Developer",
    company: "Microtron Technologies",
    period: "January 2021 – November 2021",
    location: "Surat",
    highlights: [
      "Developed robust backends using SQL/NoSQL databases and ORM frameworks.",
      "Conducted code reviews and debugging sessions to maintain code integrity.",
      "Collaborated directly with clients to translate requirements into technical specifications."
    ]
  }
];

// Whole years since the first role began, so this never goes out of date.
const [firstMonth, firstYear] = EXPERIENCE_DATA[EXPERIENCE_DATA.length - 1].period.split(' ');
export const YEARS = Math.floor(
  (Date.now() - new Date(`${firstMonth} 1, ${firstYear}`).getTime()) / (365.25 * 86_400_000)
);

export const STATS: Stat[] = [
  { label: "Years Exp.", value: `${YEARS}` },
  { label: "Daily Users", value: "10k+" },
  { label: "System Uptime", value: "99.9%" },
  { label: "AI Ops/Mo", value: "50k+" },
];

export const SKILLS_DATA: SkillCategory[] = [
  { title: "Languages", skills: ["TypeScript", "JavaScript", "Rust", "Python", "SQL"] },
  { title: "Frontend", skills: ["React", "Next.js", "SolidJS", "Tauri", "Tailwind CSS", "Three.js"] },
  { title: "Backend", skills: ["Node.js", "Express.js", "NestJS", "Microservices", "Kafka"] },
  { title: "Database", skills: ["PostgreSQL", "MongoDB", "Redis", "Prisma", "Mongoose"] },
  { title: "Cloud & DevOps", skills: ["AWS", "GCP", "Docker", "Kubernetes", "CI/CD", "Terraform"] },
  { title: "AI & Systems", skills: ["LLM Integration", "Inference Engines", "MCP", "System Design", "Performance Tuning"] },
];

// Shown as the "What I can help with" cards.
export const CAPABILITIES: FeatureBlock[] = [
  {
    title: "AI features and tools",
    description: "Adding AI to a product you already have, or building a new tool around it: assistants, coding agents, memory for AI agents, and models that run on your own hardware.",
    icon: Cpu
  },
  {
    title: "Cloud architecture",
    description: "Designing systems on AWS and GCP that keep working when one part fails, and that grow without constant maintenance.",
    icon: Cloud
  },
  {
    title: "DevOps and reliability",
    description: "Automated testing and releases with Docker, Kubernetes and CI/CD, with monitoring so problems are found early.",
    icon: GitBranch
  }
];

// The featured projects in "My work": `summary` is on the card, the rest opens
// with it. `name` matches
// data/projects.json. Every claim comes from the project's own README.
export const CASES = [
  {
    name: "Wingman",
    title: "Wingman",
    summary: 'A coding agent that can\'t say "done" until the code really works.',
    problem: "AI coding tools often say a task is done when the code doesn't even build.",
    built: "A coding agent for the terminal. It reads code through the language server and a local search index, and works with many AI providers.",
    decision: "It can't call a task done until the build, the affected tests and the code checks pass.",
  },
  {
    name: "kortex-memory",
    title: "Kortex",
    summary: "One memory that all your AI coding agents share.",
    problem: "AI coding agents forget everything between sessions, and can't share what they learned with each other.",
    built: "A self-hosted memory that agents connect to through MCP, built on PostgreSQL with vector search.",
    decision: "Each customer's data stays separate, and a custom check on every code change enforces it. When two memories disagree, Kortex shows both and never picks one silently.",
  },
  {
    name: "Echo",
    title: "SayEcho",
    summary: "A voice keyboard: press a hotkey, speak, and the text appears.",
    problem: "Typing is slow, and many voice typing tools send your speech to someone else's server.",
    built: "A voice keyboard for the desktop. Press a hotkey, speak, and the text appears in whatever app you are using.",
    decision: "Speech can be transcribed on your own computer. The cloud is a choice, not a requirement.",
  },
  {
    name: "dlm",
    title: "DLM",
    summary: "Runs AI models that are too big for your graphics card.",
    problem: "Large AI models need more graphics memory than most people's computers have.",
    built: "An engine in Rust that loads a model layer by layer, so it runs even when it doesn't fit in graphics memory.",
    decision: "Loading this way is slow, and the documentation says so. For models that do fit, compressing them took a 1.5B model on a 4 GB card from 21–27 to 79–87 tokens per second.",
  },
];

// Shown as "My own Jarvis". Keep `parts` honest: a part is "Built" when it works
// on its own, and `status` says how far connecting them is.
export const JARVIS = {
  intro: "I'm joining my projects into one assistant that handles the whole job. I ask once, it does the work, and it only comes back when it needs me.",
  steps: [
    { title: "I ask", text: "\u201CAdd dark mode to my app.\u201D I say it out loud, and the assistant listens and answers.", by: "IRA" },
    { title: "It remembers", text: "It looks up what I decided before, so I don't have to explain the project again.", by: "Kortex" },
    { title: "It does the work", text: "It makes a plan and writes the code, away from the live version.", by: "Oprevia and Wingman" },
    { title: "It checks itself", text: "The tests run and a fresh AI session reviews the change. Then it opens a pull request.", by: "Oprevia" },
    { title: "It tells me", text: "It speaks up when something is ready to approve. Until then, I don't have to watch.", by: "Sentinel" },
  ],
  status: "The parts exist on their own. I'm connecting them now, starting with voice and memory.",
  parts: [
    { name: "IRA", job: "listens and talks", state: "Built" },
    { name: "Kortex", job: "remembers", state: "Built" },
    { name: "Wingman", job: "writes code", state: "Built" },
    { name: "Oprevia", job: "runs a task from plan to pull request", state: "Built" },
    { name: "Sentinel", job: "decides when to speak up", state: "Early" },
    { name: "Connectors", job: "reaches other apps, GitHub first", state: "Early" },
  ],
};

// Shown as "How I work", in order.
export const PROCESS = [
  { title: "Understand the requirement", text: "We start with what you need and why. I want to know the problem before I talk about technology." },
  { title: "Research", text: "I study the topic, what already exists and which options fit." },
  { title: "Agree on everything with you", text: "I come back with what I found and any open questions. We agree on what will be built before any code is written." },
  { title: "Plan", text: "I turn the agreement into a written plan with AI, broken into small steps that can each be checked." },
  { title: "Build", text: "My software factory, Oprevia, takes a task from the plan and does the work in a separate container, away from your live code." },
  { title: "Check and deliver", text: "The project's tests run and a fresh AI session reviews the change. It then waits as a pull request until it is approved." },
];

export const WORKFLOW_TOOLS = [
  { title: "Building with AI", text: "Claude Code for planning and writing code, Oprevia to run tasks from start to finish, and Wingman, my own coding agent." },
  { title: "Code and checks", text: "Git and GitHub for every change, and GitHub Actions to run the tests automatically." },
  { title: "Running it", text: "Docker so it runs the same everywhere, Neon for PostgreSQL databases, and Vercel for websites." },
];

// Narrative, indexed by lib/knowledge.ts for the assistant.
export const ABOUT_PARAGRAPHS: string[] = [
  `Vedant has ${YEARS} years across the full software lifecycle: scalable web applications on the MERN stack, Python, and modern cloud platforms. His recent work has moved toward systems-level Rust, including inference engines, a browser written from scratch, and terminal-native tools.`,
  "His main focus is fault-tolerant architecture on AWS and GCP, and generative AI in production: LLM inference, agentic workflows and MCP-based memory layers. He optimizes for performance, security and long-term maintainability over feature count.",
];

// Every channel the site can route a visitor to. `resumeUrl` is null until
// a PDF lands in public/ — the assistant's resume answer degrades to an honest answer
// rather than a 404, so setting this one constant is the whole wiring.
export const CONTACT = {
  email: "vedantnimbarteofficial@gmail.com",
  github: "https://github.com/vedantnimbarte",
  githubHandle: "@vedantnimbarte",
  linkedin: "https://www.linkedin.com/in/vedant-nimbarte",
  linkedinHandle: "/in/vedant-nimbarte",
  location: "Surat, Gujarat, India",
  timeZone: "Asia/Kolkata",
  resumeUrl: null as string | null,
};
