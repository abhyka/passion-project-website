# Seen Twice — dev log

The dev-log website for the Seen Twice passion project, built with
[Astro](https://astro.build). The installation lives in its own repository:
[passion-project-installation](https://github.com/abhyka/passion-project-installation).

Live site: https://seen-twice.vercel.app

## Develop

Requires Node.js >= 22.23.4.

```bash
npm install
npm run dev        # http://localhost:4321/
npm run build      # outputs to dist/
npm run preview    # serve the built site locally
```

## Writing a post

Add a Markdown or MDX file to `src/content/blog/`. The frontmatter fields are
defined in `src/content.config.ts`.

## Links

Internal links go through the `url()` helper in `src/lib/url.ts`:

```astro
<a href={url('/blog/')}>Blog</a>
```

## Deploy

Hosted on [Vercel](https://vercel.com). Every push to `main` deploys the live
site.
