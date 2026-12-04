<script setup lang="ts">
const wishOpen = ref(false)
const confetti = ref<InstanceType<typeof ConfettiBurst> | null>(null)

function openWish() {
  wishOpen.value = true
}

function closeWish() {
  wishOpen.value = false
}

function onWishMade() {
  confetti.value?.fire()
}

onMounted(() => {
  const elements = document.querySelectorAll<HTMLElement>('[data-reveal]')

  if (!('IntersectionObserver' in window)) {
    elements.forEach((element) => element.classList.add('is-visible'))
    return
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      })
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -7% 0px'
    }
  )

  elements.forEach((element) => observer.observe(element))
  onBeforeUnmount(() => observer.disconnect())
})

useHead({
  title: 'Happy Birthday, Daddy — A Family Love Letter',
  meta: [
    { name: 'description', content: 'A little corner of the internet built with love to celebrate Daddy — from Nkem, Godfrey, Deedee, Ada and Amaka.' }
  ]
})
</script>

<template>
  <div class="relative min-h-screen bg-ink">
    <SiteHeader @wish="openWish" />

    <main>
      <HeroSection @wish="openWish" />
      <MarqueeStrip />
      <LetterSection />
      <WishStack />
      <MomentsSection />
      <FinaleSection @wish="openWish" />
    </main>

    <SiteFooter />

    <WishModal :open="wishOpen" @close="closeWish" @made="onWishMade" />
    <ConfettiBurst ref="confetti" />
    <div class="grain-overlay" aria-hidden="true" />

    <noscript>
      <style>
        .reveal { opacity: 1 !important; transform: none !important; }
      </style>
    </noscript>
  </div>
</template>
