// Adds new articles to src/data/reading.json before a build. Runs in the deploy workflow; the result is not committed.
// Entries committed in reading.json win. The list on the live site is read back too, so articles that left a feed stay for 40 days.
// A source that fails is skipped, so a broken feed can never break the site.
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const FILE = new URL('../src/data/reading.json', import.meta.url), DAY = 864e5, KEEP_DAYS = 40, KEEP_MIN = 1;
// level and niche are the starting guess for a source, max is how many automatic articles it can have at once.
// strict: also covers other subjects, so only take titles that match a topic. heise and netzpolitik.org don't allow automated readers, so they are added by hand.
export const SOURCES = {
  anthropic: { page: 'https://www.anthropic.com/research/team/frontier-red-team', host: 'www.anthropic.com', level: 3, niche: 2, max: 12 },
  microsoft: { feed: 'https://www.microsoft.com/en-us/security/blog/feed/', host: 'www.microsoft.com', level: 3, niche: 2, max: 12 },
  sans: { feed: 'https://isc.sans.edu/rssfeed_full.xml', host: 'isc.sans.edu', level: 3, niche: 3, max: 12 },
  schneier: { feed: 'https://www.schneier.com/feed/atom/', host: 'www.schneier.com', level: 2, niche: 1, max: 8 },
  krebs: { feed: 'https://krebsonsecurity.com/feed/', host: 'krebsonsecurity.com', level: 1, niche: 1, max: 8 },
  hunt: { feed: 'https://www.troyhunt.com/rss/', host: 'www.troyhunt.com', level: 1, niche: 2, max: 8 },
  portswigger: { feed: 'https://portswigger.net/research/rss', host: 'portswigger.net', level: 4, niche: 4, max: 8, topic: 'vuln' },
  beaumont: { feed: 'https://doublepulsar.com/feed', host: 'doublepulsar.com', level: 2, niche: 2, max: 8 },
  golem: { feed: 'https://rss.golem.de/rss.php?ms=security&feed=RSS2.0', host: 'www.golem.de', level: 2, niche: 2, max: 4, strict: true },
  kuketz: { feed: 'https://www.kuketz-blog.de/feed/', host: 'www.kuketz-blog.de', level: 2, niche: 2, max: 6 },
  born: { feed: 'https://borncity.com/blog/category/sicherheit/feed/', host: 'borncity.com', level: 3, niche: 3, max: 4 },
  securityinsider: { feed: 'https://www.security-insider.de/rss/news.xml', host: 'www.security-insider.de', level: 2, niche: 2, max: 4 },
  ccc: { feed: 'https://www.ccc.de/de/rss/updates.rdf', host: 'www.ccc.de', level: 1, niche: 3, max: 6 },
  heise: { host: 'www.heise.de', max: 6 }, netzpolitik: { host: 'netzpolitik.org', max: 6 },
};
// Adverts, paywalled pieces, daily round-ups and posts that aren't about security.
const SKIP = /squid|stormcast|^anzeige|^\(g\+\)|sicherheits-news|birthday|unterstützung$|^kuketz-blog|biology|kuppingercole|overall leader|webinar|hochzeit/i;
const TOPIC = [
  ['cry', /cryptogra|cryptanaly|encrypt|kryptogra|\becc\b|quantum|quanten|cipher|verschlüssel/i],
  ['ai', /\b(ai|ki|llms?|mcp|gpt|claude|gemini|openai|chatgpt)\b|agentic|prompt|\bagent(s|en)?\b/i],
  ['mal', /malware|ransom|wiper|backdoor|\brat\b|botnet|phish|stealer|clickfix|supply.chain|lieferkette|indict|arrest|gang\b|trojan|gehackt|\bhacked\b|\bhack\b|cyberangriff|cybervorfall|kompromittiert|threat actor/i],
  ['vuln', /vulnerab|flaw|exploit|\bcve\b|patch|zero.?day|injection|\bxss\b|\bbugs?\b|lücke|schwachstelle|bypass|\brce\b|toolshell/i],
  ['priv', /privacy|breach|surveil|\blaw|court|\bspies\b|datenschutz|überwach|vorratsdaten|datenleck|\bfisa\b|gesetz|polizei|bfdi|wallet|brieftasche|\bact\b|verraten/i],
];
const HARD = /reverse engineer|unpacking|kernel|cryptanaly|use.after.free|side.?channel|sideloading|deseriali|bug oracle|praxisbericht|privilege escalation|firmware/i;

export const key = (u) => { const x = new URL(u), isc = x.host === 'isc.sans.edu' && x.pathname.match(/(\d{5,})\/?$/); return isc ? `isc-${isc[1]}` : x.host.replace(/^www\./, '') + x.pathname.replace(/\/$/, ''); };
const decode = (s) => s.replace(/&#x([\da-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
  .replace(/&(lt|gt|quot|apos|nbsp|amp);/g, (_, n) => ({ lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', amp: '&' })[n]);
const clean = (s) => decode(decode(s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1'))).replace(/<[^>]+>/g, '').replace(/,? \((Mon|Tue|Wed|Thu|Fri|Sat|Sun), .*?\)$/, '').replace(/ ?\[Guest Diary\]/, '').replace(/'/g, '’').replace(/\s+/g, ' ').trim();

/** Only plain, dated, https links to the source's own site get through, whatever a feed says. */
export function valid(a) {
  const s = SOURCES[a?.source]; if (!s || typeof a.title !== 'string' || typeof a.url !== 'string') return false;
  let u; try { u = new URL(a.url); } catch { return false; }
  return u.protocol === 'https:' && u.host === s.host && a.title.length > 3 && a.title.length <= 220 && /^\d{4}-\d\d-\d\d$/.test(a.date) && Date.parse(a.date) < Date.now() + DAY
    && ['ai', 'vuln', 'mal', 'cry', 'priv', 'def'].includes(a.topic) && a.level >= 1 && a.level <= 5 && a.niche >= 1 && a.niche <= 4;
}
const wanted = (source, title) => !SKIP.test(title) && (!SOURCES[source].strict || TOPIC.some(([, r]) => r.test(title)));
export function tag(source, title) {
  const s = SOURCES[source], cve = /cve-\d/i.test(title);
  return { topic: TOPIC.find(([, r]) => r.test(title))?.[0] ?? s.topic ?? 'def', level: HARD.test(title) ? Math.max(4, s.level) : s.level, niche: cve ? Math.max(3, s.niche) : s.niche };
}
function entry(source, title, link, when) {
  const t = clean(title), date = new Date(when); if (!t || !wanted(source, t) || Number.isNaN(+date)) return null;
  let url; try { const u = new URL(decode(link.trim())); u.protocol = 'https:'; u.search = ''; u.hash = ''; url = u.href; } catch { return null; }
  const a = { source, date: date.toISOString().slice(0, 10), title: t, url, ...tag(source, t) }; return valid(a) ? a : null;
}
export function parseFeed(source, xml) {
  const get = (x, names) => { for (const n of names) { const m = x.match(new RegExp(`<${n}(?:\\s[^>]*)?>([\\s\\S]*?)</${n}>`)); if (m) return m[1]; } return ''; };
  return [...xml.matchAll(/<(item|entry)[\s>][\s\S]*?<\/\1>/g)].map(([x]) => {
    const atom = [...x.matchAll(/<link\s[^>]*>/g)].map(([l]) => l).find((l) => !/rel=/.test(l) || /rel="alternate"/.test(l));
    const link = get(x, ['link']).replace(/<!\[CDATA\[|\]\]>/g, '').trim() || atom?.match(/href="([^"]+)"/)?.[1] || '';
    return entry(source, get(x, ['title']), link, get(x, ['pubDate', 'dc:date', 'published', 'updated']).trim());
  }).filter(Boolean);
}
/** Anthropic has no feed, so read its public list: links with a heading inside, each next to a date (before or after it). */
export function parseCards(source, html) {
  const parts = [...html.matchAll(/<time[^>]*>([\s\S]*?)<\/time>|<a\s[^>]*href="(\/research\/(?!team\/)[a-z0-9-]+)"[^>]*>((?:(?!<\/a>)[\s\S])*?)<\/a>/g)]
    .map(([, time, href, inner]) => (time ? { time: clean(time) } : { href, title: inner.match(/<h\d[^>]*>([\s\S]*?)<\/h\d>/)?.[1], time: inner.match(/<time[^>]*>([\s\S]*?)<\/time>/)?.[1] })).filter((p) => p.time || p.title);
  const out = new Map(), used = new Set();
  parts.forEach((p, i) => {
    if (!p.title) return;
    const near = p.time ? p : [parts[i - 1], parts[i + 1]].find((x) => x?.time && !x.title && !used.has(x)); if (!near) return; used.add(near);
    const a = entry(source, p.title, `https://www.anthropic.com${p.href}`, `${near.time} UTC`); if (a && !out.has(a.url)) out.set(a.url, a);
  });
  return [...out.values()].sort((a, b) => b.date.localeCompare(a.date));
}
/** `own` is the committed list: its tags are kept and it is never pushed out by newer articles. The rest is tagged again each time, so better rules fix old tags. */
export function merge(own, ...found) {
  const all = new Map(), mine = new Set(own.filter(valid).map((a) => key(a.url)));
  for (const a of found.flat()) if (valid(a) && !mine.has(key(a.url)) && SOURCES[a.source].level && wanted(a.source, a.title)) all.set(key(a.url), { ...a, ...tag(a.source, a.title) });
  const n = {}, fresh = (a) => Date.now() - Date.parse(a.date) < KEEP_DAYS * DAY;
  const byDate = (a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title);
  return [...own.filter(valid), ...all.values()].sort(byDate).filter((a) => {
    const isMine = mine.has(key(a.url)), c = (n[a.source] ??= { seen: 0, auto: 0 }), first = c.seen++ < KEEP_MIN;
    return (fresh(a) || first) && (isMine || c.auto++ < SOURCES[a.source].max);
  }).map(({ source, date, title, url, topic, level, niche }) => ({ source, date, title, url, topic, level, niche }));
}
async function read(url) {
  const r = await fetch(url, { signal: AbortSignal.timeout(20000), headers: { 'User-Agent': 'webCV reading list (+https://github.com/SnileMB/webCV)' } });
  if (!r.ok) throw new Error(`HTTP ${r.status}`); const b = await r.arrayBuffer(); if (b.byteLength > 8e6) throw new Error('too big');
  try { return new TextDecoder('utf-8', { fatal: true }).decode(b); } catch { return new TextDecoder('windows-1252').decode(b); }
}
async function main() {
  const own = JSON.parse(await readFile(FILE, 'utf8')); let live = [];
  if (process.env.SITE_ORIGIN) try { live = JSON.parse(await read(`${process.env.SITE_ORIGIN}${(process.env.SITE_BASE ?? '/').replace(/\/$/, '')}/reading.json`)); } catch (e) { console.log(`live list: ${e.message}, starting from the committed one`); }
  const found = await Promise.all(Object.entries(SOURCES).filter(([, s]) => s.feed || s.page).map(async ([id, s]) => {
    try { const text = await read(s.feed ?? s.page), l = s.feed ? parseFeed(id, text) : parseCards(id, text);
    if (!l.length) { const i = text.search(/[A-Z][a-z]{2} \d{1,2}, 20\d\d/); console.log(`${id}: ${text.length} characters, first date at ${i}: ${JSON.stringify(text.slice(Math.max(0, i - 900), i + 900))}`); }
    if (s.page) for (const m of [...text.matchAll(/oss-scanner-dec-2026/g)].slice(0, 4)) console.log(`DEBUG ${m.index} ${JSON.stringify(text.slice(Math.max(0, m.index - 350), m.index + 700))}`);
    console.log(`${id}: ${l.length} read${l.length ? `, newest ${l[0].date} ${l[0].title}` : ' (check the source)'}`); return l; } catch (e) { console.log(`${id}: skipped, ${e.message}`); return []; }
  }));
  const list = merge(own, Array.isArray(live) ? live : [], found.flat()), before = new Set(own.map((a) => key(a.url)));
  await writeFile(FILE, `[\n${list.map((a) => `  ${JSON.stringify(a)}`).join(',\n')}\n]\n`);
  console.log(`${list.length} articles, ${list.filter((a) => !before.has(key(a.url))).length} not in the committed list`);
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
