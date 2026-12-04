<script setup lang="ts">
const emit = defineEmits<{ wish: [] }>()

const family = [
  { image: 'images/parents-looking.jpg', position: '50% 18%' },
  { image: 'images/dad-portrait.jpg', position: '50% 16%' },
  { image: 'images/family-trio.jpg', position: '24% 18%' },
  { image: 'images/graduation.jpg', position: '34% 18%' },
  { image: 'images/family-four.jpg', position: '75% 18%' }
]
</script>

<template>
  <section id="top" class="relative overflow-hidden pb-16 pt-32 sm:pt-36 lg:pb-24 lg:pt-44" aria-labelledby="hero-title">
    <div class="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
    <div class="dot-grid pointer-events-none absolute inset-x-0 top-0 h-[70vh] opacity-50" aria-hidden="true" />
    <div class="pointer-events-none absolute left-1/2 top-[38%] size-[42rem] -translate-x-1/2 rounded-full border border-white/[0.035]" aria-hidden="true" />
    <div class="pointer-events-none absolute left-1/2 top-[38%] size-[58rem] -translate-x-1/2 rounded-full border border-white/[0.025]" aria-hidden="true" />

    <div class="container-wide relative">
      <div class="mx-auto max-w-5xl text-center">
        <div class="reveal" data-reveal>
          <div class="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.035] py-1.5 pl-1.5 pr-4 backdrop-blur-md">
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
            <span class="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/55 sm:text-[10px]">A love letter from the family</span>
          </div>

          <h1 id="hero-title" class="mt-7 sm:mt-9">
            <span class="display block text-[clamp(2.9rem,7.1vw,6.4rem)] leading-[0.92] text-white">Happy birthday,</span>
            <span class="serif -mt-1 block text-[clamp(4.9rem,14vw,11.5rem)] leading-[0.82] text-lime">Daddy.</span>
          </h1>

          <p class="mx-auto mt-6 max-w-[40rem] text-balance text-[15px] leading-7 text-white/58 sm:mt-8 sm:text-lg sm:leading-8">
            Our first hero, our safe place, our favourite reason to celebrate. This little corner of the internet is a love letter from all of us to you.
          </p>

          <div class="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-9 sm:flex-row sm:gap-3.5">
            <a href="#wishes" class="btn btn-lime w-full sm:w-auto">
              Read the wishes
              <svg viewBox="0 0 20 20" class="size-4" fill="none" aria-hidden="true">
                <path d="M4 10h11m-4.5-4.5L15 10l-4.5 4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>
            <button type="button" class="btn btn-outline w-full sm:w-auto" @click="emit('wish')">
              <span class="text-lime" aria-hidden="true">✦</span>
              Make a wish
            </button>
          </div>

          <p class="mt-7 text-[10px] font-medium uppercase tracking-[0.18em] text-white/32 sm:text-[11px]">
            From Nkem, Godfrey, Deedee, Ada &amp; Amaka
          </p>
        </div>

        <div class="hero-stage reveal relative mx-auto mt-12 max-w-[1120px] sm:mt-16" data-reveal style="--reveal-delay: 180ms">
          <div class="pointer-events-none absolute -inset-10 rounded-[4rem] bg-lime/[0.045] blur-[70px]" aria-hidden="true" />

          <div class="photo-frame">
            <div class="relative overflow-hidden rounded-[clamp(1.35rem,3.2vw,2.4rem)]">
              <img
                :src="'images/family-six.jpg'"
                alt="Daddy and his family, dressed in white and royal blue, gathered together for a portrait"
                class="aspect-[4/3] w-full object-cover object-[center_30%] sm:aspect-[16/10]"
                width="696"
                height="685"
                fetchpriority="high"
                decoding="async"
              >

              <div class="absolute inset-x-3 bottom-3 z-20 flex flex-col gap-2.5 sm:inset-x-5 sm:bottom-5 md:flex-row md:items-end md:justify-between">
                <div class="glass-panel flex w-fit max-w-[25rem] items-center gap-3 rounded-[1.15rem] px-3 py-2.5 text-left sm:rounded-2xl sm:px-3.5 sm:py-3">
                  <span class="grid size-8 shrink-0 place-items-center rounded-full bg-lime text-sm text-ink sm:size-9" aria-hidden="true">✦</span>
                  <p class="text-[11px] leading-relaxed text-white/72 sm:text-[13px]">
                    The heartbeat of our home.
                    <span class="whitespace-nowrap text-white/38">— all of us, always</span>
                  </p>
                </div>

                <span class="inline-flex w-fit items-center gap-2 rounded-full bg-cream px-3.5 py-2 text-[9px] font-bold uppercase tracking-[0.16em] text-ink sm:px-4 sm:text-[10px]">
                  <span class="size-1.5 rounded-full bg-cobalt" aria-hidden="true" />
                  Our forever hero
                </span>
              </div>
            </div>
          </div>

          <div class="floating absolute -left-10 top-[18%] z-30 hidden w-40 rounded-[1.4rem] bg-lime p-5 text-left text-ink shadow-[0_30px_60px_-24px_rgba(0,0,0,0.8)] xl:block" style="rotate: -7deg" aria-hidden="true">
            <span class="text-xl">✦</span>
            <p class="serif mt-2 text-[2.35rem] leading-[0.9]">Best Dad.</p>
            <p class="mt-2 text-[9px] font-bold uppercase tracking-[0.2em] text-ink/55">No debate.</p>
          </div>

          <div class="floating-slow absolute -right-8 top-[9%] z-30 hidden w-56 rounded-[1.4rem] border border-white/10 bg-[#161910]/90 p-5 text-left shadow-[0_30px_70px_-28px_rgba(0,0,0,0.9)] backdrop-blur-xl xl:block" aria-hidden="true">
            <div class="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.19em] text-white/40">
              <span class="size-1.5 rounded-full bg-lime" />
              Filed under: love
            </div>
            <p class="serif mt-3 text-[1.55rem] leading-[1.08] text-cream">The man who makes everything feel possible.</p>
          </div>
        </div>

        <a href="#letter" class="reveal mt-10 inline-flex flex-col items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.22em] text-white/35 transition-colors hover:text-lime sm:mt-12" data-reveal style="--reveal-delay: 300ms">
          Scroll for the love
          <span class="h-8 w-px bg-gradient-to-b from-lime/70 to-transparent" aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
</template>
