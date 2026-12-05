# For Daddy — a family birthday love letter

A one-page birthday website built with **Nuxt 3** and **Tailwind CSS**. It is built as one continuous scrolling page: a cinematic hero, an editorial family letter, seven individual wish cards with their photos beneath each message, a **Crown the King** mini-game, a masonry photo gallery, and a navy finale. A soundtrack entry screen, music player, and confetti birthday-wish modal sit over the page. The palette is intentionally restrained — warm ivory, deep navy and muted blue — with larger body copy and higher-contrast secondary text for comfortable reading.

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

The entry screen streams **“Birthday Prayer” by Godswill James** through the official YouTube player ([official video](https://www.youtube.com/watch?v=IiNZeHV0an4)). Browsers block unmuted autoplay, so the site opens with a one-tap welcome card that starts the song and lets visitors enter. The mini player can pause, resume, replay, and open the official video; on phones it collapses to a small vinyl button so it does not cover the content.

The **Crown the King** mini-game is a family-friendly spotting game with three attempts, a local best score, hints, keyboard support, and a confetti celebration on a successful crowning.

To use a licensed audio file you own instead, place it in `public/audio/` and swap the YouTube player in [`components/BirthdaySoundtrack.vue`](components/BirthdaySoundtrack.vue) for an audio element.

## Make it yours

- **The seven messages:** edit [`data/wishes.ts`](data/wishes.ts)
- **The crown game:** edit [`components/GameSection.vue`](components/GameSection.vue)
- **The photo gallery:** edit [`components/MomentsSection.vue`](components/MomentsSection.vue)
- **Soundtrack and mini player:** edit [`components/BirthdaySoundtrack.vue`](components/BirthdaySoundtrack.vue)
- **Photos:** replace files in [`public/images`](public/images)
- **Colors and typography:** edit [`tailwind.config.ts`](tailwind.config.ts)
- **Page and card styling:** edit [`assets/css/main.css`](assets/css/main.css)
- **Page composition:** edit [`app.vue`](app.vue) and the files in [`components`](components)

## The page

Everything scrolls in one continuous editorial layout. The seven wishes sit in a vertical sequence, and each wish's associated photo appears directly below the message. The photo gallery is a normal masonry grid that flows down the page with the rest of the content.

All motion respects `prefers-reduced-motion`.

![The scrolling hero](preview/desktop.jpg)

![A wish with its photo below the message](preview/wish-stack.jpg)

![The masonry photo gallery](preview/gallery.jpg)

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
