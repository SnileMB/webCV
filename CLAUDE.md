# CLAUDE.md

Personal portfolio and CV of Alejandro Helmrich, a computer science and AI student at IE University in Madrid (graduating July 2027). He is looking for **full-time jobs and internships** in software, ML, computer vision, security and cloud. Always mention both.

This repo is public. Everything in it can be read by recruiters.

## Commands

```bash
npm install
npm run dev      # local site at http://localhost:4321
npm run build    # type check + build to dist/. Must pass before every commit
npm run preview  # serve dist/
```

Astro 7, TypeScript, no UI framework, no cookies. The only external request is the visit counter. Needs Node 22.23.4 or newer.

## Where things are

| Want to change | File |
| --- | --- |
| Name, links, email, page description | `src/data/site.ts` |
| Project list, order, card text, links | `src/data/projects.ts` |
| Home page | `src/pages/index.astro` |
| One project's page | `src/pages/work/<slug>.astro` |
| Shared top and bottom of project pages | `src/layouts/Project.astro` |
| Nav, footer, meta tags, motion switch | `src/layouts/Base.astro` |
| CV text, two versions (ML and software is the default, then security) | `src/data/cvs.ts` |
| CV PDFs, printed from the CV page on every deploy | `scripts/make-pdfs.sh` |
| CV layout. Each version prints to one A4 page | `src/pages/cv.astro` |
| My own interests page | `src/pages/interests.astro` |
| Its articles, and any tag corrections | `src/data/reading.json` (sources and topics in `reading.ts`) |
| Daily article update | `scripts/update-reading.mjs` |
| Visit and click counting | `src/scripts/count.ts`. His Discord bot receives it and only accepts page and click names it knows, so a new page must be added there too |
| Colours, type, spacing | `src/styles/global.css` |
| Point-cloud drawing | `src/scripts/cloud.ts` |
| Security policy | `src/layouts/Base.astro` (used by GitHub Pages) and `public/_headers` (other hosts). Change both |
| Deploy | `.github/workflows/deploy.yml` |

Interactive pieces in `src/components/`:

- `VisionViewer`: one pulldown rep seen as camera, depth, surface and body parts
- `SetReport`: eight reps, each with a verdict
- `HotSeat`: a playable BizPulse question with generated numbers, and a staircase of the six ranks
- `CaseTree`: three BizPulse cases whose answers recompute from new inputs
- `GraderDemo`: BizPulse grader, keywords vs meaning (25% to 100%)
- `TasteMap`: movie taste as a moving point
- `CrashRace`: a small Monte Carlo on one core vs all cores, in Web Workers
- `LootLedger`: picked up vs handed in, with a screenshot check
- `PacketBuilder`: a TCP packet with checksums computed live

## Order of importance

1. Thesis. The lifts are **lat pulldown, bench press and pull-up**. Never squats.
2. BizPulse. A past job (January to October 2026), so past tense and no link in the top bar. Still the largest section after the hero: go deep, never shrink it to a card.
3. Bigger projects, in the order of `main` in `projects.ts`. AI Ticket Resolution comes first. NASDAQ-NLP and GPU Monte Carlo belong here, not under small ones. Each has its own page, and class projects name their class (`course`) and connect the content to it.
4. Smaller ones (`small`). Cards only.

## My own interests

`/interests/` is for Alejandro, not for recruiters: a bookshelf of cyber security articles in English and German. Linked only from the footer, and `noindex`.

- Link to the articles, never summarise them. Title, source and date only.
- Thickness is how hard the topic is, height is general or niche, colour is the topic. On the German shelf too: it is never about how hard the German is.
- The deploy runs every morning and adds new articles from the feeds. They are tagged by keyword rules, so some tags are wrong: copy the entry into `reading.json` with the right tags, because committed entries win.
- heise and netzpolitik.org don't allow automated readers. Add those by hand.
- Violet `#7a3a8e` belongs to this page's Privacy books only.

## The look

The idea is that the site sees the world like a depth camera. Every project is an object made of glowing dots.

- Dark plum background, with full-width orange and cream bands to break it up. BizPulse uses `.violet` bands instead of orange, and no product screenshots: show it through things people can use. Tokens are in `:root` in `global.css`; don't add new colours.
- Dots run from cream and orange (near) to purple (far). Cyan is only for "what the computer detected", such as skeletons and checksums.
- Unbounded for headings, Figtree for text. Big headlines, short text.
- Each project page needs one thing to play with or look at that belongs to that project alone.
- Avoid: terminal or hacker themes, neon grids, glass cards, stock icons, skill bars, tech logo walls, rows of small labels, gradients on text.

## Writing

- Written for engineers. Name the method, the parameter, the trade-off and the failure. Real formulas, tables and short code blocks (`src/components/Code.astro`) are welcome.
- Still short and direct. Headlines and first sentences should make sense to a recruiter who skips the rest.
- Explain what happened, not how impressive it was. No "passionate", "leveraging", "cutting-edge".
- Team projects: present the project, use "we", and never say who did what. No "my part" lines. First person is for the thesis, BizPulse and solo projects. The CV page is the exception: it follows his own CVs, which say what he did.
- British spelling.

## Honesty rules

- Don't invent numbers, users, awards, roles or dates. Use the facts below or ask.
- Team projects always say they were a team project (`meta` in `projects.ts`). Don't use "I" for team work.
- The thesis is in progress. Say what it aims to do, never that it already measures or detects something, until there are results.
- Thesis visuals are 3D simulations, not model output. Keep the captions that say so until real results replace them.
- Demos with made-up data say so under the demo.

## Privacy rules

- No phone number, home address or ID, in the site, commits or this file. The email in `site.ts` is public on purpose.
- Guild Economy Toolkit is the public name of a private project. Don't add its internal name or repo link.
- Don't link to private repos. Thesis assistant has no link for that reason.
- No real names or footage of other people without their OK.

## Facts you can use

**BizPulse** (Full-Stack Software Engineer, January to October 2026, https://bizpulse.es)
- Before: a community on LinkedIn, YouTube, podcasts and events. No website or product. After: a live platform with paid plans.
- Next.js, Supabase (auth, Postgres with row-level security), Stripe, Vercel.
- Six modes: multiple choice, hot seat, mental maths, numerical test, mixed, full cases. 60 cases in nine types, 53 lessons.
- Ranks by XP: Intern 0, Analyst 500, Associate 2,000, VP 5,000, Director 10,000, Partner 18,000.
- Tested with students at CEU. 519 commits.
- Security: expected answers recomputed server-side from a stored seed, run ownership checked, Postgres advisory locks against duplicate rewards, an `X-Forwarded-Host` trust flaw fixed, Stripe webhook signatures, security headers. CI on every pull request, Dependabot, nightly backups with a recovery procedure.
- Grader: pass one checks rubric rules, pass two compares meaning with a multilingual sentence model running inside the app. Pass two can only add points. No API cost per answer.
- The bug: for weeks the second pass crashed silently and fell back to keywords. Cause: a native ONNX file was missing from the deployment. Fixing it broke the function size limit, which revealed that the "compressed" model was the full 1.1 GB one. Real int8 version: 279 MB. First answer rescued went from 25% to 100%.
- The benchmark: fine-tuning on 3,480 synthetic pairs didn't beat the original. The data was near copies and the test marked correct matches wrong. Rebuilt with five distractors per question across 93 rubrics, accuracy went from 92.5% to an honest 80%, with 88.9% precision.
- His article: https://medium.com/@alejandroHelmrich/free-grading-open-ended-interview-answers-without-an-llm-api-bill-553e2cee2eda

**Thesis** (November 2026 to now): "Automated Exercise Technique Assessment Using Computer Vision and Multimodal Learning". Pose estimation, vision-language models, LLM feedback. So far: the system design, his own labelling tool, first footage.

**Movie Recommender** (team, February to May 2026, class: Chatbots and Recommendation Engines): online learning, 314 tests and three CI workflows. Update: u + η·r·v with η = 0.05·(1 + 0.2/√(1+n)), norm cap 10, r = ±1 or ±2 supercharged. Vector lookup: Redis, Postgres, ALS embedding, mean of all users. Genre bonus 0.01/√(1+shown). ALS: 32 factors, regularisation 0.1, 17 iterations, alpha 15. NDCG@10: Item-CF 0.223, BPR 0.187, ALS 0.183 (shipped), SVM 0.147. Neo4j explanations (100 ms budget), LangGraph ReAct chatbot.

**NASDAQ-NLP** (team of eight, April 2026, class: Natural Language Processing and Semantic Analysis): 620 calls, 19 firms, 2007 to 2025; train 2016-2018 (about 155), test 2019-2020 (about 187). Keep the two specifications apart: with controls, negative -8.92, positive +3.31, Wald p = 0.042, out-of-sample R² -0.086; word list only, p = 0.485, R² +0.057. Q&A -10.3 vs prepared +1.82, but p = 0.218 there. Best direction accuracy 59.6%, AUC 0.600. Streamlit dashboard with "Try It Yourself", CI and unit tests.

**GPU Monte Carlo** (team, November to December 2025, class: High Performance Computing): P(at least k of N indices fall more than x in a day), R = μ + L·Z. Benchmark at 100 million trials, k = 5, x = 2%, nine indices: C 56,995 ms, OpenMP 70,670 ms, CUDA 2,773 ms. README: Python about 188,000 a second, CUDA 36 million, 192 times. CUDA vs single-core C is about 21 times. OpenMP is slower because all threads share one generator in a critical section. The repo has Python, C, OpenMP and CUDA backends. Also strong and weak scaling analysis and structured OpenMP logging. gcc 12.3, CUDA 12.2, -O3, one run each. GPU and CPU models unknown.

**Guild Economy Toolkit** (solo, built with Claude Code, 2026): crafting and refining planners for Albion Online (greedy allocation run twice, profit per focus and return on capital), and a loot checker: five-second witness merge, net deposits, in-browser Tesseract, 64-bit dHash with a distance cut-off of 10 and margin of 4 (starting values, not calibrated). About 300 tests.

**AI Ticket Resolution** (team of six, November to December 2025, class: Software Development and DevOps): frame it as a DevOps project. Six-stage GitHub Actions CI (lint and security, unit, smoke, integration, regression, end to end), Docker test environment, coverage 52% to 71%, 508+ tests, Redis cache (clustering 30 days keyed by SHA-256 of sorted titles, articles one year). Terraform, Ansible, tag-triggered deploy, Prometheus and Grafana, LLM clustering, LangGraph retrieval.

**Packet Sniffer** (team of three, 2024): libpcap in promiscuous mode, BPF filter for IPv4, headers decoded in C, CSV into a Streamlit dashboard. UDP client and server in C and a Scapy sender for test traffic.

## Technical rules

- The security policy allows only files from this site, plus sending to the visit counter. Fonts, scripts and images must be local. No inline scripts and no `eval`: Astro bundles `<script>` tags in components into files, so write those.
- Hosted on GitHub Pages at https://snilemb.github.io/webCV/. Every push to `main` deploys.
- The site lives under a base path there. Wrap every internal link, image and fetch in `path()` from `src/data/path.ts`, or it will 404 online while working locally. Test with `SITE_BASE=/webCV npm run build`.
- The security policy is only added to production builds, so check new scripts and assets with `npm run build && npm run preview`.
- Motion must stop with `prefers-reduced-motion` and the "Pause motion" button. Check `still()` from `src/scripts/cloud.ts` and listen for the `motionchange` event.
- Everything works with a keyboard and at 390px wide, with no sideways scrolling.
- Interactive pieces show their real numbers (vectors, angles, checksums), not just an animation.
- The hero draws `pulldown-first.bin` (first frame only) until `pulldown.bin` arrives. Regenerate it if that cloud changes.
- Keep new images as WebP with `width`, `height` and `alt`.

## Adding a project

1. Add an entry to `main` in `src/data/projects.ts` (or `small` for a card only).
2. Make its cloud: write 3D points to a text file, one `x y z` per line with z up, then run `node scripts/add-cloud.mjs <name> points.txt`. Around 9,000 points on the surface of a simple, recognisable object works best.
3. Copy the shape of an existing page in `src/pages/work/`, then design its own interactive piece.
4. Run `npm run build` and look at it at 1440px and 390px.

## Still to do

- [ ] Optional: a custom domain, added in the repo's Pages settings. The workflow picks it up by itself
- [ ] Replace thesis simulations with real clips and results when they exist
- [ ] Renew `public/.well-known/security.txt` before 30 November 2027
