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
    :class="{
      'wish-card--lime': wish.theme === 'lime',
      'wish-card--cream': wish.theme === 'cream',
      'wish-card--cobalt': wish.theme === 'cobalt',
      'wish-card--clay': wish.theme === 'clay',
      'wish-card--sky': wish.theme === 'sky'
    }"
    :aria-labelledby="`wish-title-${wish.id}`"
  >
    <div class="wish-card__pattern" aria-hidden="true" />
    <span class="pointer-events-none absolute -right-2 top-0 font-display text-[10rem] font-bold leading-none opacity-[0.045] sm:text-[15rem]" aria-hidden="true">
      {{ number }}
    </span>

    <div class="relative grid h-full gap-9 lg:grid-cols-[1.04fr_0.78fr] lg:items-stretch lg:gap-12 xl:gap-16">
      <div class="flex min-w-0 flex-col">
        <div class="wish-meta flex flex-wrap items-center justify-between gap-3 pb-4 sm:pb-5">
          <div class="flex items-center gap-3">
            <span class="font-display text-[13px] font-semibold tracking-[-0.02em]">
              {{ number }} <span class="opacity-35">/ {{ totalLabel }}</span>
            </span>
            <span class="h-px w-7 bg-current opacity-20" aria-hidden="true" />
            <span class="text-[8px] font-bold uppercase tracking-[0.2em] opacity-55 sm:text-[9px]">The wish stack</span>
          </div>

          <span class="wish-chip inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[8px] font-bold uppercase tracking-[0.15em] sm:text-[9px]">
            <img
              :src="wish.image"
              alt=""
              class="size-5 rounded-full object-cover object-[center_24%] ring-1 ring-current/20"
              loading="lazy"
              decoding="async"
            >
            From {{ wish.from }} · {{ wish.relation }}
          </span>
        </div>

        <div class="mt-6 sm:mt-8">
          <p class="text-[9px] font-bold uppercase tracking-[0.2em] opacity-50 sm:text-[10px]">{{ wish.kicker }}</p>
          <h3
            :id="`wish-title-${wish.id}`"
            class="wish-heading display mt-4 text-[clamp(2.05rem,4vw,3.85rem)] leading-[0.98]"
          >
            {{ wish.title }}<br>
            <span class="serif">{{ wish.titleAccent }}</span>
          </h3>
        </div>

        <div
          class="wish-body mt-5 wish-muted sm:mt-6"
          :class="wish.compact
            ? 'max-w-none space-y-2.5 text-[14px] leading-[1.72] sm:text-[14px] sm:leading-[1.75] lg:text-[15px] lg:leading-[1.72]'
            : 'max-w-[37rem] space-y-3.5 text-[14px] leading-[1.8] sm:text-[15px] sm:leading-[1.85] lg:text-[16px]'"
        >
          <p v-for="(paragraph, paragraphIndex) in wish.paragraphs" :key="paragraphIndex">
            {{ paragraph }}
          </p>
        </div>

        <div
          class="wish-signoff mt-auto flex items-end justify-between gap-4 border-t"
          :class="wish.compact ? 'pt-4 sm:pt-5' : 'pt-6 sm:pt-7'"
          :style="{ borderColor: 'var(--wc-line)' }"
        >
          <div>
            <p class="text-[8px] font-bold uppercase tracking-[0.2em] opacity-45 sm:text-[9px]">{{ wish.signOff }}</p>
            <p class="wish-signature mt-2">{{ wish.signature }}</p>
          </div>
          <span class="hidden select-none font-serif text-[5.5rem] leading-[0.45] opacity-15 sm:block" aria-hidden="true">”</span>
        </div>
      </div>

      <figure class="hidden min-h-0 flex-col lg:flex">
        <div class="wish-image relative h-[280px] overflow-hidden rounded-[1.35rem] sm:h-[340px] sm:rounded-[1.65rem] lg:h-full lg:min-h-[390px] lg:max-h-[500px]">
          <img
            :src="wish.image"
            :alt="wish.imageAlt"
            class="h-full w-full object-cover object-[center_24%] transition-transform duration-[1.2s] ease-smooth hover:scale-[1.025]"
            loading="lazy"
            decoding="async"
          >
          <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" aria-hidden="true" />
          <span class="wish-note absolute bottom-3.5 left-3.5 right-3.5 w-fit rounded-full bg-cream px-3.5 py-2 text-[8px] font-extrabold uppercase tracking-[0.14em] text-ink sm:bottom-4 sm:left-4 sm:text-[9px]">
            {{ wish.note }}
          </span>
        </div>
        <figcaption class="mt-3 flex items-center justify-between gap-4 px-1 text-[8px] font-semibold uppercase tracking-[0.16em] opacity-45 sm:text-[9px]">
          <span>{{ wish.imageCaption }}</span>
          <span class="hidden sm:inline">With love</span>
        </figcaption>
      </figure>
    </div>
  </article>
</template>
