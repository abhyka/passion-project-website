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

## Checks

```bash
./check.sh   # builds the site and looks for broken internal links
```

GitHub runs the same file on every pull request. Vercel makes a preview of each pull
request and publishes `main`.

## Writing a post

Copy `src/content/blog/example-post.md`, rename it and fill it in. The file name
becomes the link. Posts with `draft: true` only show up in `npm run dev`. Remove
that line to publish the post.

The site name and description are in `src/consts.ts`, the intro text is in
`src/pages/index.astro`.

## Links

Internal links go through the `url()` helper in `src/lib/url.ts`:

```astro
<a href={url('/')}>Home</a>
```

## Deploy

Hosted on [Vercel](https://vercel.com). Every push to `main` deploys the live
site.
