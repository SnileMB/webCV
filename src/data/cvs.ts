/** The two CVs on /cv. The email comes from site.ts. Never add a phone number or home address here: this repo and the site are public. */
export interface Entry { name: string; note?: string; href?: string; place?: string; role?: string; date: string; line?: string; points?: string[] }
export interface CV { id: string; tab: string; /** File name of the PDF, made by scripts/make-pdfs.sh */ pdf: string; summary: string; experience: Entry[]; projects: Entry[]; tools: string }

const gh = 'https://github.com/';

export const education: Entry[] = [
  { name: 'IE University', place: 'Madrid, Spain', role: 'Bachelor in Computer Science and Artificial Intelligence', date: 'Expected: July 2027', line: 'Reinforcement Learning 9.2/10, Chatbots and Recommendation Engines 8.8/10, Personality and Emotion for AI Design 9.5/10' },
  { name: 'Simon Fraser University', place: 'Vancouver, Canada', role: 'Exchange semester', date: 'September to December 2026' },
  { name: 'American School Madrid', place: 'Madrid, Spain', role: 'International Baccalaureate (IB), HL Physics and HL Business', date: 'Graduated: June 2023' },
];
export const permits = 'EU work authorisation. Eligible to sign an internship agreement via IE University.';
export const languages = [['English', 'native'], ['Spanish', 'native'], ['German', 'fluent']];

const bizpulse = { name: 'BizPulse', note: 'Finance interview-prep platform', href: '/work/bizpulse/', place: 'Madrid, Spain', role: 'Full-Stack Software Engineer', date: 'January to October 2026' };
const grader: Entry = { name: 'Semantic Answer Grader', href: 'https://medium.com/@alejandroHelmrich/free-grading-open-ended-interview-answers-without-an-llm-api-bill-553e2cee2eda', date: 'July to September 2026', points: [
  'Fine-tuned a multilingual bi-encoder with contrastive learning on 3,480 synthetic pairs, then diagnosed flaws in the training data and retrieval evaluation (verbatim positives, in-batch false negatives) after it failed to beat the zero-shot baseline.',
  'Rebuilt the benchmark to run the production matcher against 5 distractor concepts, replacing an inflated 92.5% with an honest 80% accuracy (88.9% precision), and shrank the int8-quantised ONNX model from 1.1 GB to 279 MB for serverless inference.',
] };
const tickets: Entry = { name: 'AI Ticket Resolution Platform', href: gh + 'javidsegura/ticket_resolution_platform', date: 'November to December 2025', points: [
  'Co-developed a 6-person full-stack platform that uses LLMs to cluster support tickets into a 3-level category taxonomy, generate knowledge-base articles with LangGraph, and answer from company documents via RAG, with background job processing, deployed on Azure with Terraform and Docker.',
  'Shaped product scope and owned testing and delivery: built a 6-stage CI/CD pipeline (lint and security scan through Playwright E2E) that gates merges, raised coverage from 52% to 71% across 508+ tests, and added Redis article caching validated against live MySQL, Redis and ChromaDB.',
] };

const thesis: Entry = { name: 'Automated Exercise Technique Assessment', note: 'Bachelor thesis', href: '/work/exercise-feedback/', date: 'November 2026 to now', points: [
  'Researching how pose estimation, vision-language models and LLMs can assess lat pulldowns, bench presses and pull-ups from video, with feedback linked to the frames behind it.',
  'Designed the modular architecture, built a custom annotation platform for repetition-level labels, and started collecting footage.',
] };

/** The first one is the default on /cv. */
export const cvs: CV[] = [
  {
    id: 'ml', tab: 'ML and software', pdf: 'Alejandro-Helmrich-CV-ML.pdf',
    summary: 'Analytical, detail-oriented Computer Science and AI student who likes turning machine learning into reliable, user-facing products. Experienced in full-stack development (Python, FastAPI, React), NLP and recommendation systems, and used to working in teams. Seeking jobs and internships in machine learning, data science, AI engineering or software engineering. Available from January 2027.',
    experience: [{ ...bizpulse, points: [
      'Built a full-stack finance interview-prep platform in Next.js, Supabase and Stripe, with parameterised case studies, an XP ranking system, leaderboards and subscription checkout.',
      'Engineered a hybrid NLP grader combining rubric matching with multilingual sentence embeddings (ONNX, MPNet), reaching 89% precision on a 40-case paraphrase benchmark.',
      'Evaluated fine-tuned against zero-shot bi-encoders and recalibrated decision thresholds, improving recall across 93 open-question rubrics through error analysis.',
    ] }],
    projects: [thesis, grader, tickets, { name: 'Movie Recommender', href: gh + 'Tee-Time-Software-Solutions/arrival-movie-recommender', date: 'February to May 2026', points: [
      'Co-developed a full-stack movie recommendation app with a swipe interface (FastAPI, PostgreSQL, Redis, React 19), serving personalised feeds from ALS matrix-factorisation embeddings trained on MovieLens.',
      'Built the online learning layer that updates each user’s taste vector in real time from swipes, with an adaptive learning rate, a norm cap and a Redis-backed genre-exploration bonus. Also owned testing and CI: 314 unit and integration tests (real Postgres and Redis) and 3 GitHub Actions workflows.',
    ] }],
    tools: 'Python, TypeScript, SQL, FastAPI, React, PostgreSQL, MySQL, Redis, ChromaDB, scikit-learn, ONNX, LangGraph, RAG, Docker, Terraform, Azure, GitHub Actions, pytest, Playwright.',
  },
  {
    id: 'security', tab: 'Security', pdf: 'Alejandro-Helmrich-CV-Security.pdf',
    summary: 'Computer Science and AI student with hands-on experience in application security, secure CI/CD and network programming. Addressed authorisation, race-condition and secret-exposure risks in a production platform, and co-developed a packet capture tool in C. Seeking a security engineering role. Available part-time from January 2027 and full-time from mid-July 2027.',
    experience: [{ ...bizpulse, points: [
      'Architected and delivered a production platform in Next.js, TypeScript, Supabase (PostgreSQL) and Stripe, from schema design to deployment, across 519 commits.',
      'Enforced server-authoritative grading by recomputing expected answers from a stored seed, verifying run ownership on each submission, and using PostgreSQL advisory locks to prevent race conditions and duplicate rewards.',
      'Remediated a host-header trust flaw identified in a code audit, in which a client-controlled X-Forwarded-Host value could have exposed an internal API secret during server-to-server requests.',
      'Implemented layered access and data controls: PostgreSQL row-level security (RLS), Stripe webhook signature verification, HTTP security headers and environment-based secrets management.',
      'Automated type checking, linting and unit testing on every pull request with GitHub Actions, alongside Dependabot updates and nightly database backups with a documented recovery procedure.',
    ] }],
    projects: [grader, tickets, { name: 'Network Packet Sniffer', href: gh + 'javidsegura/PacketSniffer', date: 'October to December 2024', points: [
      'Developed a packet sniffer in C with libpcap in a 3-person team, capturing live IPv4 traffic in promiscuous mode with BPF filtering and parsing Ethernet, IP, TCP and UDP headers down to the payload.',
      'Built traffic analysis in Python and Streamlit that classifies packets across 30+ service ports, charts top talkers per IP, and flags source IPs exceeding packet-volume thresholds.',
    ] }],
    tools: 'Python, TypeScript, C, SQL, Next.js, React, FastAPI, PostgreSQL (RLS), Redis, Docker, Terraform, Azure, GitHub Actions, Bandit (SAST), libpcap, secrets management, GDPR.',
  },
];
