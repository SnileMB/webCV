export interface Project {
  slug: string;
  name: string;
  /** One or two plain sentences for cards. */
  summary: string;
  /** What Alejandro did himself. Required for team work. */
  mine?: string;
  meta: string;
  stack: string[];
  /** File in public/clouds, without .bin */
  cloud: string;
  yaw?: number;
  links?: { label: string; href: string }[];
}

const gh = 'https://github.com/';

/** Main work. Every entry has its own page in src/pages/work/<slug>.astro */
export const main: Project[] = [
  {
    slug: 'exercise-feedback', name: 'Exercise feedback from video', cloud: 'pulldown', yaw: -2.5,
    summary: 'My bachelor thesis. It watches gym footage, measures every rep and shows you the moment your technique slipped.',
    meta: 'Bachelor thesis, November 2026 to now', stack: ['Pose estimation', 'Vision-language models', 'LLMs', 'Python'],
  },
  {
    slug: 'bizpulse', name: 'BizPulse', cloud: 'podium', yaw: -0.4,
    summary: 'A finance interview-prep platform, taken from nothing to live, with a grader that understands written answers.',
    meta: 'Full-stack software engineer intern, January to October 2026', stack: ['Next.js', 'Supabase', 'Stripe', 'ONNX', 'transformers.js'],
    links: [{ label: 'Visit BizPulse', href: 'https://bizpulse.es' }, { label: 'Read my article on the grader', href: 'https://medium.com/@alejandroHelmrich/free-grading-open-ended-interview-answers-without-an-llm-api-bill-553e2cee2eda' }],
  },
  {
    slug: 'movie-recommender', name: 'Movie Recommender', cloud: 'arrival', yaw: -0.45,
    summary: 'A movie app you swipe, with a feed that changes after every single swipe.',
    mine: 'I built the live learning behind the feed, worked on model training, and owned testing: 314 tests and three CI workflows.',
    meta: 'Team project, February to May 2026', stack: ['FastAPI', 'PostgreSQL', 'Redis', 'React', 'Neo4j'],
    links: [{ label: 'See the code', href: gh + 'Tee-Time-Software-Solutions/arrival-movie-recommender' }],
  },
  {
    slug: 'nasdaq-nlp', name: 'NASDAQ-NLP', cloud: 'nasdaq', yaw: -0.4,
    summary: 'Do markets react more to bad tone than to good? We tested it on 620 earnings calls and wrote the paper.',
    mine: 'I built the live dashboard, including a tool that scores any text you paste, plus the CI and unit tests.',
    meta: 'Research project, team of eight, April 2026', stack: ['Python', 'Word2Vec', 'scikit-learn', 'Streamlit'],
    links: [{ label: 'Open the live dashboard', href: 'https://nasdaq-nlp.streamlit.app/' }, { label: 'See the code and paper', href: gh + 'Tee-Time-Software-Solutions/NASDAQ-NLP' }],
  },
  {
    slug: 'gpu-monte-carlo', name: 'GPU Monte Carlo', cloud: 'gpu', yaw: -0.25,
    summary: 'How likely is it that Europe’s stock markets crash together? 100 million simulations, from plain Python up to CUDA.',
    mine: 'I wrote the scaling analysis that shows how speed grows with more threads, and the run logging for the OpenMP version.',
    meta: 'Team project, November to December 2025', stack: ['C', 'CUDA', 'OpenMP', 'MPI', 'Slurm'],
    links: [{ label: 'See the code', href: gh + 'javidsegura/gpu-montecarlo-risk' }],
  },
  {
    slug: 'guild-economy-toolkit', name: 'Guild Economy Toolkit', cloud: 'albion', yaw: -0.4,
    summary: 'A web app for the player economy of an online game. It plans profitable crafting and works out who kept the shared loot.',
    meta: 'Solo project, built with Claude Code, 2026', stack: ['Next.js', 'TypeScript', 'Tesseract.js', 'IndexedDB', 'Vitest'],
  },
  {
    slug: 'ticket-resolution', name: 'AI Ticket Resolution', cloud: 'tickets', yaw: -0.4,
    summary: 'Turns a pile of support tickets into a few real problems, then drafts the help article for each one.',
    mine: 'I shaped the product scope and owned delivery: a six-stage release pipeline, and coverage up from 52% to 71%.',
    meta: 'Team of six, November to December 2025', stack: ['FastAPI', 'LangGraph', 'ChromaDB', 'Redis', 'Azure', 'Terraform'],
    links: [{ label: 'See the code', href: gh + 'javidsegura/ticket_resolution_platform' }],
  },
  {
    slug: 'packet-sniffer', name: 'Packet Sniffer', cloud: 'sniffer', yaw: -0.55,
    summary: 'Captures live network traffic in C and reads every packet, from the Ethernet header down to the contents.',
    mine: 'I wrote the sender. It builds TCP packets field by field and works out its own checksums.',
    meta: 'Team of three, 2024', stack: ['C', 'libpcap', 'Raw sockets', 'Python', 'Streamlit'],
    links: [{ label: 'See the code', href: gh + 'javidsegura/PacketSniffer' }],
  },
];

export interface SmallProject { name: string; summary: string; meta: string; cloud: string; yaw?: number; href?: string }

export const small: SmallProject[] = [
  { name: 'MoneySplit', cloud: 'money', yaw: -0.4, summary: 'Splits income across a team and works out each person’s tax, for Spain, the US or your own brackets. 547 tests.', meta: 'Solo, 2025. FastAPI, React, Docker', href: gh + 'SnileMB/MoneySplit' },
  { name: 'BOBLUR', cloud: 'boblur', yaw: -0.4, summary: 'A calorie tracker where the AI’s guess is only a draft. You correct it before anything is saved.', meta: 'Solo, early days. TypeScript, Supabase', href: gh + 'SnileMB/calorieappSni' },
  { name: 'Game-playing bots', cloud: 'bots', yaw: -0.5, summary: 'AI players for Uno, Quoridor and Ghosts.', meta: 'Team, 2025. Python', href: gh + 'Diechi09/AI_Reasoning_Games' },
  { name: 'Thesis assistant', cloud: 'capstone', yaw: -0.3, summary: 'A Discord bot that picks my next task, sends reminders and compares experiment runs.', meta: 'Solo, 2026. TypeScript, Cloudflare Workers' },
  { name: 'AfterEats', cloud: 'aftereats', yaw: -0.4, summary: 'Finds somewhere to eat after a night out.', meta: 'Early web project, 2024' },
];
export const bySlug = (slug: string) => main.find((p) => p.slug === slug)!;
