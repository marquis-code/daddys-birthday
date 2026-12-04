# For Daddy — a family birthday love letter

A one-page birthday website built with **Nuxt 3** and **Tailwind CSS**. It includes a cinematic ivory and deep-navy hero, an editorial family letter, a sticky stacked-card scroll experience for the five messages, a **Crown the King** mini-game, a soundtrack entry screen and music player, an interactive fan-deck photo gallery, and a confetti birthday-wish modal. The palette is intentionally restrained — warm ivory, deep navy and muted blue — with larger body copy and higher-contrast secondary text for comfortable reading.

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

## Music

The entry screen streams the **full official “Happy Birthday” track by Simi, Adekunle Gold & Deja** through the official YouTube player ([official video](https://www.youtube.com/watch?v=XS4ZTYn_2EY)). Browsers block unmuted autoplay, so the site opens with a one-tap welcome card that starts the song and lets visitors enter. The floating mini player can pause, resume, replay, and open the official video.

The **Crown the King** mini-game is a family-friendly spotting game with three attempts, a local best score, hints, keyboard support, and a confetti celebration on a successful crowning.

To use a licensed audio file you own instead, place it in `public/audio/` and swap the YouTube player in [`components/BirthdaySoundtrack.vue`](components/BirthdaySoundtrack.vue) for an audio element.

## Make it yours

- **The five messages:** edit [`data/wishes.ts`](data/wishes.ts)
- **The crown game:** edit [`components/GameSection.vue`](components/GameSection.vue)
- **The fanned photo gallery:** edit [`components/MomentsSection.vue`](components/MomentsSection.vue)
- **Soundtrack and mini player:** edit [`components/BirthdaySoundtrack.vue`](components/BirthdaySoundtrack.vue)
- **Photos:** replace files in [`public/images`](public/images)
- **Colors and typography:** edit [`tailwind.config.ts`](tailwind.config.ts)
- **Animations and card-stack styling:** edit [`assets/css/main.css`](assets/css/main.css)
- **Page composition:** edit [`app.vue`](app.vue) and the files in [`components`](components)

The stacked wish cards use CSS sticky positioning on desktop and mobile, with JavaScript checking that every card actually fits the viewport before enabling the effect. Very short viewports gracefully fall back to a normal flowing column instead of clipping content. All motion respects `prefers-reduced-motion`.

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

All photographs are the family's own and are stored locally in `public/images` as optimized WebP files — no external image services are used. Images are eager-loaded so the page never reveals blank photo frames while scrolling.
