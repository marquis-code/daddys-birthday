<script setup lang="ts">
const wishOpen = ref(false)
const confetti = ref<InstanceType<typeof ConfettiBurst> | null>(null)

function openWish() {
  wishOpen.value = true
}

function closeWish() {
  wishOpen.value = false
}

function celebrate() {
  confetti.value?.fire()
}

useHead({
  title: 'Happy Birthday, Daddy — A Family Love Letter',
  meta: [
    { name: 'description', content: 'A little corner of the internet built with love to celebrate Daddy — five love letters, a crown game, and a soundtrack.' }
  ]
})
</script>

<template>
  <div class="relative min-h-screen bg-paper">
    <SiteHeader @wish="openWish" />

    <main tabindex="-1">
      <HeroSection @wish="openWish" />
      <MarqueeStrip />
      <LetterSection />
      <WishStack />
      <GameSection @celebrate="celebrate" />
      <MomentsSection />
      <FinaleSection @wish="openWish" />
    </main>

    <SiteFooter />

    <WishModal :open="wishOpen" @close="closeWish" @made="celebrate" />
    <BirthdaySoundtrack @celebrate="celebrate" />
    <ConfettiBurst ref="confetti" />
    <div class="grain-overlay" aria-hidden="true" />

    <noscript>
      <style>
        #sound-gate { display: none !important; }
      </style>
    </noscript>
  </div>
</template>
