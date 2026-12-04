<script setup lang="ts">
const words = [
  'Happy birthday, Daddy',
  'Our forever hero',
  'Husband · Father · Safe place',
  'Loved beyond words',
  'The heartbeat of our home',
  'Always & always'
]
</script>

<template>
  <section class="relative overflow-hidden border-y border-ink/15 bg-paper py-4 text-ink/60 sm:py-5" aria-label="A birthday message from the family">
    <p class="sr-only">Happy birthday, Daddy. Our forever hero. Husband, father, safe place. Loved beyond words.</p>
    <div class="marquee" aria-hidden="true">
      <div class="marquee-track">
        <div v-for="group in 2" :key="group" class="marquee-group">
          <template v-for="(word, index) in words" :key="`${group}-${index}`">
            <span class="font-display text-[clamp(1rem,2.2vw,1.55rem)] font-semibold uppercase tracking-[-0.035em]">{{ word }}</span>
            <span class="text-[0.72em] opacity-60">✦</span>
          </template>
        </div>
      </div>
    </div>
  </section>
</template>
