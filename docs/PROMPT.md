# Starter prompts for Claude Code

Open Claude Code in this folder. It reads `CLAUDE.md` by itself, so prompts can be short.

## First session

```
Read CLAUDE.md, then run the site and look at every page at 1440px and 390px.

Go through the site with me, starting with BizPulse:
1. Ask me up to five questions about what I built there that the page doesn't cover yet
   (product decisions, payments, the case engine, user feedback, things that went wrong).
2. Use my answers to add depth to src/pages/work/bizpulse.astro. Keep the look and the writing
   rules. Every new section needs something to look at or play with, not only text.
3. Do the same for each team project, and correct anything I say is wrong. Present the project
   as a whole; don't add who did what.

Don't invent facts. Run npm run build and check both sizes before you call it done.
```

## Use your own domain

```
Move this site from github.io to <domain>. Read the deploy workflow first, tell me which DNS
records and GitHub settings I have to change myself, then check every link once it's live.
```

## Add a project

```
Add a new project page for <repo or description>. Follow "Adding a project" in CLAUDE.md.
Read the code first, tell me what you'd highlight, and wait for my OK before writing.
Suggest three ideas for its interactive piece and let me pick.
```

## Swap in real thesis results

```
I have real clips and model output in <folder>. Replace the simulated pulldown in
VisionViewer and SetReport with them, and remove the "simulation" captions only where the data is real.
```
