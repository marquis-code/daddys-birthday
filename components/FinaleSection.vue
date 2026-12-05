<script setup lang="ts">
const emit = defineEmits<{ wish: [] }>()

const family = [
  { name: 'Nkem', role: 'Wife' },
  { name: 'Godfrey', role: 'Son' },
  { name: 'David', role: 'Son' },
  { name: 'Ada', role: 'Daughter' },
  { name: 'Amaka', role: 'Daughter' },
  { name: 'Goodluck', role: 'Son' }
]
</script>

<template>
  <section id="finale" class="relative pb-6 pt-16 sm:pb-10 sm:pt-20 lg:pt-24" aria-labelledby="finale-title">
    <div class="container-wide">
      <div class="relative overflow-hidden rounded-[2.25rem] bg-royal-deep px-4 py-10 text-cream shadow-[0_50px_140px_-55px_rgba(30,51,73,0.35)] sm:rounded-[3rem] sm:px-10 sm:py-12 lg:rounded-[4rem] lg:px-16 lg:py-14">
        <div class="pointer-events-none absolute inset-0 opacity-[0.09]" aria-hidden="true" style="background-image: radial-gradient(currentColor 0.8px, transparent 0.8px); background-size: 20px 20px;" />
        <div class="pointer-events-none absolute -right-24 -top-28 size-[27rem] rounded-full border border-cream/15" aria-hidden="true" />
        <div class="pointer-events-none absolute -right-10 -top-14 size-[20rem] rounded-full border border-cream/15" aria-hidden="true" />
        <div class="pointer-events-none absolute -bottom-36 -left-24 size-[30rem] rounded-full border border-cream/15" aria-hidden="true" />

        <span class="absolute left-6 top-6 rotate-[-8deg] text-3xl sm:left-10 sm:top-8 sm:text-4xl" aria-hidden="true">✦</span>
        <span class="absolute right-8 top-1/3 hidden -rotate-6 text-2xl sm:block" aria-hidden="true">✦</span>
        <span class="absolute bottom-10 left-1/3 hidden rotate-12 text-xl opacity-65 sm:block" aria-hidden="true">✦</span>

        <div class="relative mx-auto max-w-5xl text-center">
          <p class="eyebrow-light">
            <span class="size-1.5 rounded-full bg-white" aria-hidden="true" />
            And finally, from all of us
          </p>

          <h2 id="finale-title" class="display mt-5 text-balance text-[clamp(2.8rem,6.8vw,7.4rem)] leading-[0.86] text-cream">
            We love you,<br>
            <span class="serif">Daddy.</span>
          </h2>

          <p class="mx-auto mt-5 max-w-2xl text-balance text-[18px] leading-8 text-cream/80 sm:mt-6 sm:text-[19px] sm:leading-9">
            Here’s to the man who gave us everything and asked for nothing. May this year bring you rest, joy, and a thousand little reasons to smile.
          </p>

          <div class="mt-6 flex flex-col items-center justify-center gap-3 sm:mt-7 sm:flex-row">
            <button type="button" class="btn btn-white w-full sm:w-auto" @click="emit('wish')">
              Make a wish
              <span aria-hidden="true">✦</span>
            </button>
            <a href="#wishes" class="inline-flex items-center gap-2 rounded-full px-4 py-3 text-[13px] font-bold uppercase tracking-[0.16em] text-cream/65 transition-colors hover:text-cream">
              Read the wishes again
              <span aria-hidden="true">↑</span>
            </a>
          </div>

          <div class="mt-8 border-t border-cream/20 pt-6 sm:mt-10">
            <p class="text-[12px] font-bold uppercase tracking-[0.14em] text-cream/65">With all our love, today and always</p>
            <div class="mt-5 flex flex-wrap justify-center gap-x-7 gap-y-5 sm:gap-x-12">
              <div v-for="person in family" :key="person.name" class="min-w-[4.5rem]">
                <p class="serif text-[1.9rem] leading-none sm:text-[2.15rem]">{{ person.name }}</p>
                <p class="mt-1 text-[12px] font-bold uppercase tracking-[0.13em] text-cream/60 sm:text-[12px]">{{ person.role }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
