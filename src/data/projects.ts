export interface Project {
  slug: string;
  name: string;
  /** One or two plain sentences for cards. */
  summary: string;
  /** What Alejandro did himself. Required for team work. */
  mine?: string;
  meta: string;
  /** The university class it was made for, if any. */
  course?: string;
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
    summary: 'My bachelor thesis. Pose estimation measures every rep in a gym video, and multimodal models turn that into feedback linked to the exact frames.',
    meta: 'Bachelor thesis, November 2026 to now', stack: ['Pose estimation', 'Vision-language models', 'LLMs', 'Python'],
  },
  {
    slug: 'bizpulse', name: 'BizPulse', cloud: 'podium', yaw: -0.4,
    summary: 'A finance interview-prep platform taken from empty repo to production, with an in-app embedding model that grades free-text answers.',
    meta: 'Full-stack software engineer intern, January to October 2026', stack: ['Next.js', 'Supabase', 'Stripe', 'ONNX Runtime', 'transformers.js'],
    links: [{ label: 'Visit BizPulse', href: 'https://bizpulse.es' }, { label: 'Read my article on the grader', href: 'https://medium.com/@alejandroHelmrich/free-grading-open-ended-interview-answers-without-an-llm-api-bill-553e2cee2eda' }],
  },
  {
    slug: 'ticket-resolution', name: 'AI Ticket Resolution', cloud: 'tickets', yaw: -0.4,
    summary: 'A DevOps project around an LLM product that clusters support tickets and drafts help articles. Tested, containerised and deployed through a pipeline.',
    mine: 'I owned testing and delivery: a six-stage CI pipeline that gates merges, Dockerised test environments, a Redis cache, and coverage up from 52% to 71%.',
    course: 'Software Development and DevOps',
    meta: 'Team of six, November to December 2025', stack: ['GitHub Actions', 'Docker', 'Terraform', 'Redis', 'FastAPI', 'LangGraph'],
    links: [{ label: 'See the code', href: gh + 'javidsegura/ticket_resolution_platform' }],
  },
  {
    slug: 'movie-recommender', name: 'Movie Recommender', cloud: 'arrival', yaw: -0.45,
    summary: 'A swipe-based film recommender. Implicit-feedback ALS, with each user’s vector updated online after every swipe.',
    mine: 'I built the online learning layer (adaptive step, norm cap, genre exploration) and owned testing: 314 tests and three CI workflows.',
    course: 'Chatbots and Recommendation Engines',
    meta: 'Team project, February to May 2026', stack: ['FastAPI', 'PostgreSQL', 'Redis', 'React', 'Neo4j'],
    links: [{ label: 'See the code', href: gh + 'Tee-Time-Software-Solutions/arrival-movie-recommender' }],
  },
  {
    slug: 'nasdaq-nlp', name: 'NASDAQ-NLP', cloud: 'nasdaq', yaw: -0.4,
    summary: 'Do markets react more to bad tone than to good? An event study on 620 earnings calls, with a Wald test for asymmetry and a paper.',
    mine: 'I built the Streamlit dashboard, with live scoring of any text you paste, plus the unit tests and CI.',
    course: 'Natural Language Processing and Semantic Analysis',
    meta: 'Research project, team of eight, April 2026', stack: ['Python', 'Word2Vec', 'scikit-learn', 'Streamlit'],
    links: [{ label: 'Open the live dashboard', href: 'https://nasdaq-nlp.streamlit.app/' }, { label: 'See the code and paper', href: gh + 'Tee-Time-Software-Solutions/NASDAQ-NLP' }],
  },
  {
    slug: 'gpu-monte-carlo', name: 'GPU Monte Carlo', cloud: 'gpu', yaw: -0.25,
    summary: 'How likely is a joint crash across Europe’s stock indices? A correlated Monte Carlo with 100 million trials, from Python to CUDA.',
    mine: 'I wrote the strong and weak scaling analysis, and structured logging for the OpenMP backend.',
    course: 'High Performance Computing',
    meta: 'Team project, November to December 2025', stack: ['C', 'CUDA', 'OpenMP', 'GSL', 'Slurm'],
    links: [{ label: 'See the code', href: gh + 'javidsegura/gpu-montecarlo-risk' }],
  },
  {
    slug: 'guild-economy-toolkit', name: 'Guild Economy Toolkit', cloud: 'albion', yaw: -0.4,
    summary: 'A production optimiser and loot auditor for an online game’s player economy, with OCR and perceptual hashing running in the browser.',
    meta: 'Solo project, built with Claude Code, 2026', stack: ['Next.js', 'TypeScript', 'Tesseract.js', 'IndexedDB', 'Vitest'],
  },
  {
    slug: 'packet-sniffer', name: 'Packet Sniffer', cloud: 'sniffer', yaw: -0.55,
    summary: 'A libpcap sniffer in C that decodes Ethernet, IPv4, TCP and UDP down to the payload, with a raw-socket packet sender.',
    mine: 'I wrote the sender. It crafts IPv4 and TCP SYN headers field by field, and computes both checksums.',
    meta: 'Team of three, 2024', stack: ['C', 'libpcap', 'Raw sockets', 'Python', 'Streamlit'],
    links: [{ label: 'See the code', href: gh + 'javidsegura/PacketSniffer' }],
  },
];

export interface SmallProject { name: string; summary: string; meta: string; cloud: string; yaw?: number; href?: string }

export const small: SmallProject[] = [
  { name: 'MoneySplit', cloud: 'money', yaw: -0.4, summary: 'Splits commission income across a team with progressive tax for Spain, the US or custom brackets. REST API, 547 tests.', meta: 'Solo, 2025. FastAPI, React, Docker', href: gh + 'SnileMB/MoneySplit' },
  { name: 'BOBLUR', cloud: 'boblur', yaw: -0.4, summary: 'A calorie tracker where the AI’s guess is only a draft. You correct it before anything is saved.', meta: 'Solo, early days. TypeScript, Supabase', href: gh + 'SnileMB/calorieappSni' },
  { name: 'Game-playing bots', cloud: 'bots', yaw: -0.5, summary: 'AI players for Uno, Quoridor and Ghosts.', meta: 'Team, 2025. Python', href: gh + 'Diechi09/AI_Reasoning_Games' },
  { name: 'Thesis assistant', cloud: 'capstone', yaw: -0.3, summary: 'A Discord bot that picks my next task, sends reminders and compares experiment runs.', meta: 'Solo, 2026. TypeScript, Cloudflare Workers' },
  { name: 'AfterEats', cloud: 'aftereats', yaw: -0.4, summary: 'Finds somewhere to eat after a night out.', meta: 'Early web project, 2024' },
];
export const bySlug = (slug: string) => main.find((p) => p.slug === slug)!;
