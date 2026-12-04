<script setup lang="ts">
const emit = defineEmits<{ wish: [] }>()

const family = [
  { name: 'Nkem', role: 'Wife' },
  { name: 'Godfrey', role: 'Son' },
  { name: 'Deedee', role: 'Daughter' },
  { name: 'Ada', role: 'Daughter' },
  { name: 'Amaka', role: 'Daughter' }
]
</script>

<template>
  <section id="finale" class="relative pb-4 pt-12 sm:pb-6 sm:pt-16 lg:pt-20" aria-labelledby="finale-title">
    <div class="container-wide">
      <div class="relative overflow-hidden rounded-[2.25rem] bg-lime px-5 py-16 text-ink shadow-[0_50px_140px_-45px_rgba(216,255,83,0.28)] sm:rounded-[3rem] sm:px-10 sm:py-20 lg:rounded-[4rem] lg:px-16 lg:py-24">
        <div class="pointer-events-none absolute inset-0 opacity-[0.09]" aria-hidden="true" style="background-image: radial-gradient(currentColor 0.8px, transparent 0.8px); background-size: 20px 20px;" />
        <div class="pointer-events-none absolute -right-24 -top-28 size-[27rem] rounded-full border border-ink/10" aria-hidden="true" />
        <div class="pointer-events-none absolute -right-10 -top-14 size-[20rem] rounded-full border border-ink/10" aria-hidden="true" />
        <div class="pointer-events-none absolute -bottom-36 -left-24 size-[30rem] rounded-full border border-ink/10" aria-hidden="true" />

        <span class="absolute left-6 top-6 rotate-[-8deg] text-3xl sm:left-10 sm:top-8 sm:text-4xl" aria-hidden="true">✦</span>
        <span class="absolute right-8 top-1/3 hidden -rotate-6 text-2xl sm:block" aria-hidden="true">✦</span>
        <span class="absolute bottom-10 left-1/3 hidden rotate-12 text-xl opacity-50 sm:block" aria-hidden="true">✦</span>

        <div class="relative mx-auto max-w-5xl text-center">
          <p class="eyebrow-dark reveal" data-reveal>
            <span class="size-1.5 rounded-full bg-ink/70" aria-hidden="true" />
            And finally, from all of us
          </p>

          <h2 id="finale-title" class="display reveal mt-7 text-balance text-[clamp(3.1rem,8.4vw,8.6rem)] leading-[0.84]" data-reveal style="--reveal-delay: 80ms">
            We love you,<br>
            <span class="serif">Daddy.</span>
          </h2>

          <p class="reveal mx-auto mt-7 max-w-2xl text-balance text-[15px] leading-7 text-ink/62 sm:mt-8 sm:text-base sm:leading-8" data-reveal style="--reveal-delay: 150ms">
            Here’s to the man who gave us everything and asked for nothing. May this year bring you rest, joy, and a thousand little reasons to smile.
          </p>

          <div class="reveal mt-8 flex flex-col items-center justify-center gap-3 sm:mt-9 sm:flex-row" data-reveal style="--reveal-delay: 220ms">
            <button type="button" class="btn btn-ink w-full sm:w-auto" @click="emit('wish')">
              Make a wish
              <span aria-hidden="true">✦</span>
            </button>
            <a href="#wishes" class="inline-flex items-center gap-2 rounded-full px-4 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-ink/55 transition-colors hover:text-ink">
              Read the wishes again
              <span aria-hidden="true">↑</span>
            </a>
          </div>

          <div class="reveal mt-14 border-t border-ink/15 pt-8 sm:mt-16" data-reveal style="--reveal-delay: 280ms">
            <p class="text-[9px] font-bold uppercase tracking-[0.22em] text-ink/45">With all our love, today and always</p>
            <div class="mt-5 flex flex-wrap justify-center gap-x-7 gap-y-5 sm:gap-x-12">
              <div v-for="person in family" :key="person.name" class="min-w-[4.5rem]">
                <p class="serif text-[1.65rem] leading-none sm:text-[1.8rem]">{{ person.name }}</p>
                <p class="mt-1 text-[8px] font-bold uppercase tracking-[0.18em] text-ink/40 sm:text-[9px]">{{ person.role }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
