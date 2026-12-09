// Prefixes an internal path with the site's base path, so links work both on
// GitHub Pages (served from /passion-project/) and later at a domain root.
// Usage: url('/blog/') → '/passion-project/blog/'
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const url = (path: string) => `${base}${path}`;
