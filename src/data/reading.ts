import list from './reading.json';

/** Titles, sources and dates only. No summaries. `level` is 1 (easy) to 5 (hard), `niche` is 1 (general) to 4 (niche). */
export interface Article { source: string; date: string; title: string; url: string; topic: string; level: number; niche: number }
export const articles = list as Article[];

export const sources: Record<string, { name: string; lang: 'en' | 'de' }> = {
  anthropic: { name: 'Anthropic red team', lang: 'en' }, microsoft: { name: 'Microsoft Security', lang: 'en' }, sans: { name: 'SANS', lang: 'en' },
  schneier: { name: 'Bruce Schneier', lang: 'en' }, krebs: { name: 'Brian Krebs', lang: 'en' }, hunt: { name: 'Troy Hunt', lang: 'en' },
  portswigger: { name: 'James Kettle’s team', lang: 'en' }, beaumont: { name: 'Kevin Beaumont', lang: 'en' },
  heise: { name: 'heise', lang: 'de' }, golem: { name: 'Golem', lang: 'de' }, netzpolitik: { name: 'netzpolitik.org', lang: 'de' }, kuketz: { name: 'Kuketz-Blog', lang: 'de' },
  born: { name: 'Borns IT-Blog', lang: 'de' }, securityinsider: { name: 'Security-Insider', lang: 'de' }, ccc: { name: 'CCC', lang: 'de' },
};
/** Book colour and band colour per topic. */
export const topics: Record<string, { en: string; de: string; ink: string; band: string }> = {
  ai: { en: 'AI and attacks', de: 'KI und Angriffe', ink: '#ffb45c', band: '#170826' },
  vuln: { en: 'Bugs and exploits', de: 'Lücken und Exploits', ink: '#ff7a54', band: '#170826' },
  mal: { en: 'Malware and crime', de: 'Malware und Kriminalität', ink: '#170826', band: '#ffb45c' },
  cry: { en: 'Cryptography', de: 'Kryptografie', ink: '#d9bfe8', band: '#2f1550' },
  priv: { en: 'Privacy and law', de: 'Datenschutz und Recht', ink: '#7a3a8e', band: '#fff0da' },
  def: { en: 'Defence and tools', de: 'Abwehr und Werkzeuge', ink: '#2f1550', band: '#ff7a54' },
};
