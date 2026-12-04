# For Daddy — a family birthday love letter

A one-page birthday website built with **Nuxt 3** and **Tailwind CSS**. It includes a cinematic dark/lime hero, an editorial family letter, a sticky stacked-card scroll experience for the five messages, a photo gallery, and a confetti birthday-wish modal.

## Run locally

```bash
pnpm install
pnpm dev
```

The site runs at `http://localhost:3000`.

## Production build

```bash
pnpm build
node .output/server/index.mjs
```

Or generate a static deployment with:

```bash
pnpm generate
```

## Make it yours

- **The five messages:** edit [`data/wishes.ts`](data/wishes.ts)
- **Photos:** replace files in [`public/images`](public/images)
- **Colors and typography:** edit [`tailwind.config.ts`](tailwind.config.ts)
- **Animations and card-stack styling:** edit [`assets/css/main.css`](assets/css/main.css)
- **Page composition:** edit [`app.vue`](app.vue) and the files in [`components`](components)

The stacked wish cards use CSS sticky positioning on desktop and gracefully fall back to a single flowing column on mobile. All motion respects `prefers-reduced-motion`.

## Deploy

The site is set up for GitHub Pages. Pushing to `main` triggers the workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which generates the static Nuxt app and publishes it to Pages.

For the deployed project path, the workflow sets:

```bash
NUXT_APP_BASE_URL=/<repository-name>/
```

You can also build the static site locally with the same base path:

```bash
NUXT_APP_BASE_URL=/daddys-birthday/ pnpm generate
```

## Preview

Screenshots of the finished design are in [`preview`](preview).

## A note on the photos

All photographs are the family's own and are stored locally in `public/images` — no external image services are used.
