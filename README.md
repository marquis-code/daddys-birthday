# For Daddy — a family birthday love letter

A one-page birthday website built with **Nuxt 3** and **Tailwind CSS**. It is built as a full-screen card deck: a cinematic hero, an editorial family letter, six individual wish cards, a **Crown the King** mini-game, an interactive fanned photo gallery, and a navy finale. A soundtrack entry screen, music player, and confetti birthday-wish modal sit over the deck. The palette is intentionally restrained — warm ivory, deep navy and muted blue — with larger body copy and higher-contrast secondary text for comfortable reading.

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

The entry screen streams **“Birthday Prayer” by Godswill James** through the official YouTube player ([official video](https://www.youtube.com/watch?v=IiNZeHV0an4)). Browsers block unmuted autoplay, so the site opens with a one-tap welcome card that starts the song and lets visitors enter. The mini player can pause, resume, replay, and open the official video; on phones it collapses to a small vinyl button so it does not cover the cards.

The **Crown the King** mini-game is a family-friendly spotting game with three attempts, a local best score, hints, keyboard support, and a confetti celebration on a successful crowning.

To use a licensed audio file you own instead, place it in `public/audio/` and swap the YouTube player in [`components/BirthdaySoundtrack.vue`](components/BirthdaySoundtrack.vue) for an audio element.

## Make it yours

- **The six messages:** edit [`data/wishes.ts`](data/wishes.ts)
- **The crown game:** edit [`components/GameSection.vue`](components/GameSection.vue)
- **The fanned photo gallery:** edit [`components/MomentsSection.vue`](components/MomentsSection.vue)
- **Soundtrack and mini player:** edit [`components/BirthdaySoundtrack.vue`](components/BirthdaySoundtrack.vue)
- **Photos:** replace files in [`public/images`](public/images)
- **Colors and typography:** edit [`tailwind.config.ts`](tailwind.config.ts)
- **Deck and card styling:** edit [`assets/css/main.css`](assets/css/main.css)
- **Page composition:** edit [`app.vue`](app.vue) and the files in [`components`](components)

## The page deck

The site is one continuous deck of eleven full-screen cards: the hero, the letter, six wishes, the game, the gallery, and the finale. Each card sticks just below the floating navigation while the next one slides over it. The navigation tucks away while the deck is moving and returns when scrolling stops. In-page links and buttons jump directly to the matching card.

The hero, wishes, and gallery fit their cards at standard desktop and phone sizes. On shorter screens, the longer pages — the letter, the game, the longest wish, and the finale — scroll inside their card, so the deck stays intact without clipping the larger type. All motion respects `prefers-reduced-motion`.

![The full-page hero card](preview/desktop.jpg)

![The fanned photo gallery](preview/gallery.jpg)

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
