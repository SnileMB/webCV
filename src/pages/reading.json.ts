import { articles } from '../data/reading';
/** The next daily build reads this file back, so articles that left a feed stay on the shelf. */
export const GET = () => new Response(JSON.stringify(articles), { headers: { 'Content-Type': 'application/json' } });
