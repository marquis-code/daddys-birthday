<script setup lang="ts">
import type { Wish } from '~/data/wishes'

const props = defineProps<{
  wish: Wish
  index: number
  total: number
}>()

const number = computed(() => String(props.index + 1).padStart(2, '0'))
const totalLabel = computed(() => String(props.total).padStart(2, '0'))
</script>

<template>
  <article
    class="wish-card"
    :class="{ 'wish-card--royal': wish.theme === 'royal', 'wish-card--cream': wish.theme === 'cream', 'wish-card--cobalt': wish.theme === 'cobalt', 'wish-card--clay': wish.theme === 'clay', 'wish-card--sky': wish.theme === 'sky', 'wish-card--ice': wish.theme === 'ice' }"
    :aria-labelledby="`wish-title-${wish.id}`"
  >
    <div class="wish-card__pattern" aria-hidden="true" />
    <span class="pointer-events-none absolute -right-2 top-0 font-display text-[10rem] font-bold leading-none opacity-[0.045] sm:text-[15rem]" aria-hidden="true">
      {{ number }}
    </span>

    <div class="relative flex flex-col">
      <div class="wish-meta flex flex-wrap items-center justify-between gap-3 pb-4 sm:pb-5">
        <div class="flex items-center gap-3">
          <span class="font-display text-[15px] font-semibold tracking-[-0.02em]">
            {{ number }} <span class="opacity-35">/ {{ totalLabel }}</span>
          </span>
          <span class="h-px w-7 bg-current opacity-20" aria-hidden="true" />
          <span class="text-[12px] font-bold uppercase tracking-[0.14em] opacity-70 sm:text-[12px]">A birthday wish</span>
        </div>

        <span class="wish-chip inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[12px] font-bold uppercase tracking-[0.15em] sm:text-[12px]">
          <img
            :src="wish.image"
            alt=""
            class="size-5 rounded-full object-cover object-[center_24%] ring-1 ring-current/20"
            loading="eager"
            decoding="async"
          >
          From {{ wish.from }} · {{ wish.relation }}
        </span>
      </div>

      <div class="mt-5 grid gap-6 sm:mt-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <div>
          <p class="text-[12px] font-bold uppercase tracking-[0.14em] opacity-65 sm:text-[12px]">{{ wish.kicker }}</p>
          <h3
            :id="`wish-title-${wish.id}`"
            class="wish-heading display mt-4 text-[clamp(2.05rem,4vw,3.85rem)] leading-[0.98]"
          >
            {{ wish.title }}<br>
            <span class="serif">{{ wish.titleAccent }}</span>
          </h3>
        </div>

        <div class="flex flex-col justify-between">
          <div class="wish-body wish-muted space-y-3.5 text-[16px] leading-[1.8] sm:text-[17px] sm:leading-[1.85] lg:text-[18px]">
            <p v-for="(paragraph, paragraphIndex) in wish.paragraphs" :key="paragraphIndex">
              {{ paragraph }}
            </p>
          </div>

          <div
            class="wish-signoff mt-7 flex items-end justify-between gap-4 border-t"
            :class="wish.compact ? 'pt-4 sm:pt-5' : 'pt-5 sm:pt-6'"
            :style="{ borderColor: 'var(--wc-line)' }"
          >
            <div>
              <p class="text-[12px] font-bold uppercase tracking-[0.14em] opacity-60 sm:text-[12px]">{{ wish.signOff }}</p>
              <p class="wish-signature mt-2">{{ wish.signature }}</p>
            </div>
            <span class="hidden select-none font-serif text-[5.5rem] leading-[0.45] opacity-15 sm:block" aria-hidden="true">”</span>
          </div>
        </div>
      </div>

      <figure class="mx-auto mt-7 w-full max-w-[40rem] sm:mt-8">
        <div class="wish-image relative aspect-[3/2] overflow-hidden rounded-[1.35rem] sm:rounded-[1.65rem]">
          <img
            :src="wish.image"
            :alt="wish.imageAlt"
            class="h-full w-full object-cover object-[center_24%] transition-transform duration-[1.2s] ease-smooth hover:scale-[1.025]"
            loading="eager"
            decoding="async"
          >
          <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" aria-hidden="true" />
          <span class="wish-note absolute bottom-3.5 left-3.5 right-3.5 w-fit rounded-full bg-cream px-3.5 py-2 text-[12px] font-extrabold uppercase tracking-[0.14em] text-ink sm:bottom-4 sm:left-4 sm:text-[12px]">
            {{ wish.note }}
          </span>
        </div>
        <figcaption class="mt-3 flex items-center justify-between gap-4 px-1 text-[12px] font-semibold uppercase tracking-[0.16em] opacity-60 sm:text-[12px]">
          <span>{{ wish.imageCaption }}</span>
          <span class="hidden sm:inline">With love</span>
        </figcaption>
      </figure>
    </div>
  </article>
</template>
