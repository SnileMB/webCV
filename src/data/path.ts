/** Puts the site's base path in front of a root path, so the site also works at github.io/<repo>. */
export const path = (p: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + p;
