// Prefixes an internal path with Astro's `base` setting, so links keep working if the site ever
// moves to a subpath. On Vercel the site is at the domain root: url('/blog/') → '/blog/'
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const url = (path: string) => `${base}${path}`;
