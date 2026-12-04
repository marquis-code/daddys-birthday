<script setup lang="ts">
const emit = defineEmits<{ wish: [] }>()

const family = [
  { image: 'images/parents-looking.webp', position: '50% 18%' },
  { image: 'images/dad-portrait.webp', position: '50% 16%' },
  { image: 'images/family-trio.webp', position: '24% 18%' },
  { image: 'images/graduation.webp', position: '34% 18%' },
  { image: 'images/family-four.webp', position: '75% 18%' }
]
</script>

<template>
  <section class="relative flex h-full min-h-0 flex-col overflow-hidden" aria-labelledby="hero-title">
    <div class="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
    <div class="dot-grid pointer-events-none absolute inset-0 opacity-55" aria-hidden="true" />
    <div class="pointer-events-none absolute -right-24 top-1/3 size-[28rem] rounded-full border border-ink/[0.06]" aria-hidden="true" />
    <div class="pointer-events-none absolute -left-28 bottom-0 size-[34rem] rounded-full border border-ink/[0.05]" aria-hidden="true" />

    <div class="relative flex h-full min-h-0 w-full flex-col px-5 pb-4 pt-4 sm:px-8 sm:pb-6 sm:pt-6 lg:px-12 lg:py-9">
      <div class="grid min-h-0 flex-1 gap-7 lg:grid-cols-[1.02fr_0.78fr] lg:items-stretch lg:gap-10">
        <div class="flex min-h-0 flex-col items-center justify-center text-center lg:items-start lg:text-left">
          <div class="inline-flex items-center gap-2.5 rounded-full border border-ink/10 bg-white/80 py-1 pl-1 pr-3.5 shadow-[0_12px_30px_-20px_rgba(11,23,54,0.35)] backdrop-blur-md">
            <div class="flex -space-x-2.5">
              <img
                v-for="(person, index) in family"
                :key="index"
                :src="person.image"
                alt=""
                :style="{ objectPosition: person.position }"
                class="avatar"
                width="40"
                height="40"
                loading="eager"
              >
            </div>
            <span class="text-[12px] font-semibold uppercase tracking-[0.13em] text-ink/60">A family love letter</span>
          </div>

          <h1 id="hero-title" class="mt-5 sm:mt-6 lg:mt-7">
            <span class="display block text-[clamp(2.35rem,5.4vw,5.8rem)] leading-[0.92] text-ink">Happy birthday,</span>
            <span class="serif -mt-1 block text-[clamp(3.6rem,9.2vw,9.2rem)] leading-[0.82] text-royal">Daddy.</span>
          </h1>

          <p class="mx-auto mt-4 max-w-[35rem] text-balance text-[16px] leading-7 text-ink/65 sm:mt-5 sm:text-[18px] sm:leading-8 lg:mx-0 lg:text-[19px] lg:leading-9">
            Our first hero, our safe place, our favourite reason to celebrate. This little corner of the internet is a love letter from all of us to you.
          </p>

          <div class="mt-5 flex w-full max-w-[23rem] items-stretch gap-2 sm:mt-6 sm:max-w-none sm:gap-3">
            <a href="#wishes" class="btn btn-royal flex-[1.25] !px-4 !py-3 text-[13px] sm:!px-6 sm:!py-3.5 sm:text-[14px] lg:flex-none">
              Read the wishes
              <svg viewBox="0 0 20 20" class="size-4" fill="none" aria-hidden="true">
                <path d="M4 10h11m-4.5-4.5L15 10l-4.5 4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>
            <button type="button" class="btn btn-outline flex-1 !px-4 !py-3 text-[13px] sm:!px-6 sm:!py-3.5 sm:text-[14px] lg:flex-none" @click="emit('wish')">
              <span class="text-royal" aria-hidden="true">✦</span>
              Make a wish
            </button>
          </div>

          <p class="mt-4 text-[11px] font-medium uppercase tracking-[0.13em] text-ink/60 sm:text-[12px]">
            From Nkem, Godfrey, David, Ada, Amaka &amp; Goodluck
          </p>

          <a href="#letter" class="mt-4 hidden items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.13em] text-ink/55 transition-colors hover:text-royal sm:inline-flex">
            Next — the letter
            <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div class="relative hidden min-h-0 overflow-hidden rounded-[1.6rem] border border-ink/10 bg-cream/60 shadow-[0_35px_80px_-45px_rgba(11,23,54,0.4)] lg:block">
          <img
            :src="'images/family-six.webp'"
            alt="Daddy and his family, dressed in white and royal blue, gathered together for a portrait"
            class="absolute inset-0 h-full w-full object-cover object-[center_30%]"
            width="696"
            height="685"
            fetchpriority="high"
            decoding="async"
          >
          <div class="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" aria-hidden="true" />
          <div class="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
            <p class="max-w-[18rem] rounded-[1rem] border border-white/15 bg-ink/55 px-3 py-2.5 text-[13px] leading-snug text-white/80 backdrop-blur-md">
              The heartbeat of our home.
            </p>
            <span class="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-cream px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-ink">
              <span class="size-1.5 rounded-full bg-royal" aria-hidden="true" />
              Forever hero
            </span>
          </div>
        </div>
      </div>

      <div class="relative mt-4 h-[clamp(6rem,18vh,11rem)] shrink-0 overflow-hidden rounded-[1.25rem] border border-ink/10 lg:hidden">
        <img
          :src="'images/family-six.webp'"
          alt="Daddy and his family, dressed in white and royal blue, gathered together for a portrait"
          class="h-full w-full object-cover object-[center_30%]"
          width="696"
          height="685"
          fetchpriority="high"
          decoding="async"
        >
        <div class="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" aria-hidden="true" />
        <p class="absolute bottom-3 right-3 rounded-full bg-cream px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-ink">
          The heartbeat of our home
        </p>
      </div>
    </div>
  </section>
</template>
