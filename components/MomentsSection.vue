<script setup lang="ts">
const moments = [
  {
    src: 'images/family-five.jpg',
    alt: 'Daddy and Mummy with three of their sons in white outfits',
    caption: 'The whole crew.',
    tag: 'Family',
    aspect: 'aspect-[4/5]',
    position: 'center 22%'
  },
  {
    src: 'images/parents-christmas.jpg',
    alt: 'Daddy and Mummy dressed in matching burgundy outfits outside a Christmas-decorated building',
    caption: 'Christmas, together.',
    tag: 'The holidays',
    aspect: 'aspect-[3/4]',
    position: 'center 20%'
  },
  {
    src: 'images/family-four.jpg',
    alt: 'Daddy and Mummy with two of their daughters in royal blue outfits',
    caption: 'His girls.',
    tag: 'Sunday best',
    aspect: 'aspect-[3/4]',
    position: 'center 22%'
  },
  {
    src: 'images/parents-car.jpg',
    alt: 'Daddy and Mummy laughing together beside a silver car',
    caption: 'Still laughing together.',
    tag: 'Just us',
    aspect: 'aspect-[4/5]',
    position: 'center 18%'
  },
  {
    src: 'images/selfie.jpg',
    alt: 'A close-up selfie of Daddy and Mummy smiling together outdoors',
    caption: 'Caught in the moment.',
    tag: 'Real life',
    aspect: 'aspect-[3/4]',
    position: 'center 20%'
  },
  {
    src: 'images/worship.jpg',
    alt: 'Daddy worshipping with his family at church',
    caption: 'A heart full of praise.',
    tag: 'Faith',
    aspect: 'aspect-[4/3]',
    position: 'center 40%'
  }
]
</script>

<template>
  <section id="moments" class="relative overflow-hidden border-t border-white/10 py-24 sm:py-28 lg:py-36" aria-labelledby="moments-title">
    <div class="pointer-events-none absolute -right-40 top-20 size-[30rem] rounded-full bg-clay/[0.055] blur-[120px]" aria-hidden="true" />

    <div class="container-wide relative">
      <div class="grid gap-8 lg:grid-cols-[1.05fr_0.66fr] lg:items-end lg:gap-16">
        <div>
          <p class="eyebrow reveal" data-reveal>
            <span class="size-1.5 rounded-full bg-lime" aria-hidden="true" />
            A life in pictures
          </p>
          <h2 id="moments-title" class="display reveal mt-6 text-[clamp(2.8rem,6vw,6.2rem)] leading-[0.94] text-white" data-reveal style="--reveal-delay: 80ms">
            Our favourite<br>
            <span class="serif text-lime">frames.</span>
          </h2>
        </div>

        <div class="reveal lg:pb-2" data-reveal style="--reveal-delay: 160ms">
          <p class="max-w-md text-[15px] leading-7 text-white/50 sm:text-base sm:leading-8">
            The big celebrations, the quiet Sundays, and all the beautiful in-between. A few moments from a lifetime of them.
          </p>
        </div>
      </div>

      <div class="reveal mt-12 columns-1 gap-3.5 sm:columns-2 sm:gap-4 lg:mt-16 lg:columns-3" data-reveal style="--reveal-delay: 120ms">
        <figure
          v-for="moment in moments"
          :key="moment.src"
          class="gallery-frame group mb-3.5 break-inside-avoid sm:mb-4"
        >
          <img
            :src="moment.src"
            :alt="moment.alt"
            :class="moment.aspect"
            :style="{ objectPosition: moment.position }"
            class="w-full object-cover"
            loading="lazy"
            decoding="async"
          >
          <figcaption class="gallery-caption">
            <div>
              <p class="text-[8px] font-bold uppercase tracking-[0.17em] text-lime sm:text-[9px]">{{ moment.tag }}</p>
              <p class="mt-1.5 font-serif text-[1.35rem] italic leading-none text-cream sm:text-[1.55rem]">{{ moment.caption }}</p>
            </div>
            <span class="grid size-8 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.08] text-xs text-white/60 backdrop-blur-md transition-all duration-500 group-hover:border-lime group-hover:bg-lime group-hover:text-ink sm:size-9" aria-hidden="true">
              ✦
            </span>
          </figcaption>
        </figure>
      </div>

      <div class="reveal mt-12 flex flex-col items-start justify-between gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-center" data-reveal>
        <p class="max-w-md font-serif text-[1.35rem] italic leading-snug text-white/55 sm:text-[1.55rem]">
          “A thousand moments, and still not enough frames.”
        </p>
        <a href="#finale" class="text-link">
          One last thing
          <svg viewBox="0 0 20 20" class="size-4" fill="none" aria-hidden="true">
            <path d="M4 10h11m-4.5-4.5L15 10l-4.5 4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </a>
      </div>
    </div>
  </section>
</template>
