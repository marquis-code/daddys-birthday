<script setup lang="ts">
import { wishes } from '~/data/wishes'
</script>

<template>
  <section id="wishes" class="relative overflow-hidden border-t border-ink/10 py-20 sm:py-24 lg:py-32" aria-labelledby="wishes-title">
    <div class="pointer-events-none absolute right-0 top-1/4 size-[32rem] translate-x-1/3 rounded-full bg-cobalt/[0.07] blur-[130px]" aria-hidden="true" />

    <div class="container-wide relative">
      <div class="grid gap-8 lg:grid-cols-[1.05fr_0.62fr] lg:items-end lg:gap-16">
        <div>
          <p class="eyebrow">
            <span class="size-1.5 rounded-full bg-royal" aria-hidden="true" />
            Seven letters, one very loved man
          </p>
          <h2 id="wishes-title" class="display mt-6 text-[clamp(2.8rem,6vw,6.2rem)] leading-[0.94] text-ink">
            The wishes.<br>
            <span class="serif text-royal">Read them slowly.</span>
          </h2>
        </div>

        <div class="lg:pb-2">
          <p class="max-w-md text-[18px] leading-8 text-ink/65 sm:text-[19px] sm:leading-9">
            Seven voices. Seven letters. One man who means the world to all of us. Take your time with each one.
          </p>
          <div class="mt-6 inline-flex items-center gap-3 rounded-full border border-ink/10 px-4 py-2.5 text-[12px] font-semibold uppercase tracking-[0.13em] text-ink/60">
            <span class="flex items-center gap-1" aria-hidden="true">
              <span class="size-1 rounded-full bg-royal" />
              <span class="size-1 rounded-full bg-royal/60" />
              <span class="size-1 rounded-full bg-royal/30" />
            </span>
            Best enjoyed with a full heart
          </div>
        </div>
      </div>

      <div class="mt-12 space-y-7 sm:mt-14 sm:space-y-9 lg:mt-20 lg:space-y-12">
        <WishCard
          v-for="(wish, index) in wishes"
          :key="wish.id"
          :wish="wish"
          :index="index"
          :total="wishes.length"
        />
      </div>

      <a href="#game" class="group mt-14 flex items-center justify-center gap-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink/65 transition-colors hover:text-royal sm:mt-16">
        <span class="h-px w-8 bg-ink/15 transition-colors group-hover:bg-royal/50 sm:w-10" aria-hidden="true" />
        The best is still to come — play the game
        <span aria-hidden="true" class="transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
        <span class="h-px w-8 bg-ink/15 transition-colors group-hover:bg-royal/50 sm:w-10" aria-hidden="true" />
      </a>
    </div>
  </section>
</template>
