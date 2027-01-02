# webcv

The portfolio of Alejandro Helmrich. Every project is drawn as a cloud of points, the way a depth camera would see it.

Live at https://snilemb.github.io/webCV/. Every push to `main` deploys it.

```bash
npm install
npm run dev
```

Needs Node 22.23.4 or newer. Built with Astro and TypeScript. No cookies. The only outside request counts visits and a few clicks, without storing who the visitor is.

- `CLAUDE.md`: how the site is organised, design and writing rules, project facts
- `docs/PROMPT.md`: prompts to keep building it with Claude Code

The body model in the renders comes from [MakeHuman](http://www.makehumancommunity.org/) (CC0).
