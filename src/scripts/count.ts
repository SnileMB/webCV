/**
 * Counts page views and a few clicks on my own Discord bot. No cookies. It sends the page, the site the visitor came from
 * and nothing else. Open any page with #notme once to stop counting your own browser, and #countme to start again.
 */
import { site } from '../data/site';

let off = false;
try {
  if (location.hash === '#notme') localStorage.setItem('count', 'off');
  if (location.hash === '#countme') localStorage.removeItem('count');
  off = localStorage.getItem('count') === 'off';
} catch { /* storage blocked: count as usual */ }

const live = location.origin === site.counter.from && !off && !(navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl;
const send = (key: string, from?: string) => { if (live) navigator.sendBeacon?.(site.counter.to, JSON.stringify({ key, from })); };

const base = import.meta.env.BASE_URL.replace(/\/$/, ''), page = location.pathname.slice(base.length).replace(/\/?$/, '/');
// The reading shelf is mine, so it isn't counted.
if (page !== '/interests/') {
  let from = '';
  try { const host = new URL(document.referrer).hostname; if (host !== location.hostname) from = host; } catch { /* typed in, or hidden by the other site */ }
  send(page, from);
}

const links: [string, string][] = [['mailto:', 'click-email'], [site.linkedin, 'click-linkedin'], [site.medium, 'click-medium']];
addEventListener('click', (e) => {
  const a = (e.target as Element | null)?.closest?.('a'); if (!a) return;
  const pdf = a.dataset.pdf; if (pdf) return send(`cv-${pdf}`);
  const key = links.find(([start]) => a.href.startsWith(start))?.[1] ?? (a.href.startsWith(site.github) ? 'click-github' : ''); if (key) send(key);
}, { capture: true });
