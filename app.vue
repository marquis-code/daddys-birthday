<script setup lang="ts">
import { wishes } from '~/data/wishes'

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

const deckRef = ref<HTMLElement | null>(null)
const navHidden = ref(false)
let deckFrame = 0
let deckMotion: MediaQueryList | null = null
let navIdleTimer: ReturnType<typeof setTimeout> | undefined

function updateDeckStack() {
  deckFrame = 0
  const pages = Array.from(deckRef.value?.querySelectorAll<HTMLElement>('.deck-page') ?? [])
  if (!pages.length) return

  const reduced = deckMotion?.matches ?? false

  pages.forEach((page, index) => {
    if (reduced || index === pages.length - 1) {
      page.style.transform = ''
      return
    }

    const next = pages[index + 1]
    const pageTop = Number.parseFloat(window.getComputedStyle(page).top) || 0
    const nextTop = next.getBoundingClientRect().top
    const travel = Math.max(1, window.innerHeight - pageTop)
    const progress = Math.min(1, Math.max(0, (window.innerHeight - nextTop) / travel))

    page.style.transform = `translate3d(0, ${-8 * progress}px, 0) scale(${1 - progress * 0.035})`
  })
}

function requestDeckUpdate() {
  if (deckFrame) return
  deckFrame = window.requestAnimationFrame(updateDeckStack)
}

function onWindowScroll() {
  navHidden.value = true
  if (navIdleTimer) clearTimeout(navIdleTimer)
  navIdleTimer = setTimeout(() => {
    navHidden.value = false
  }, 380)
  requestDeckUpdate()
}

function onDeckMotionChange() {
  requestDeckUpdate()
}

function onDeckAnchorClick(event: MouseEvent) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

  const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]')
  const hash = link?.getAttribute('href')
  if (!hash || hash === '#') return

  const target = document.getElementById(hash.slice(1))
  if (!target) return

  const firstPage = deckRef.value?.querySelector<HTMLElement>('.deck-page')
  const deckTop = firstPage ? Number.parseFloat(window.getComputedStyle(firstPage).top) || 0 : 0
  const targetTop = target.getBoundingClientRect().top + window.scrollY

  event.preventDefault()
  window.scrollTo({
    top: Math.max(0, targetTop - deckTop),
    behavior: deckMotion?.matches ? 'auto' : 'smooth'
  })
}

onMounted(async () => {
  deckMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  deckMotion.addEventListener('change', onDeckMotionChange)
  window.addEventListener('scroll', onWindowScroll, { passive: true })
  window.addEventListener('resize', requestDeckUpdate)
  window.addEventListener('load', requestDeckUpdate)
  document.addEventListener('click', onDeckAnchorClick)
  await nextTick()
  requestDeckUpdate()
})

onBeforeUnmount(() => {
  deckMotion?.removeEventListener('change', onDeckMotionChange)
  window.removeEventListener('scroll', onWindowScroll)
  window.removeEventListener('resize', requestDeckUpdate)
  window.removeEventListener('load', requestDeckUpdate)
  document.removeEventListener('click', onDeckAnchorClick)
  if (deckFrame) window.cancelAnimationFrame(deckFrame)
  if (navIdleTimer) clearTimeout(navIdleTimer)
})

useHead({
  title: 'Happy Birthday, Daddy — A Family Love Letter',
  meta: [
    { name: 'description', content: 'A little corner of the internet built with love to celebrate Daddy — five love letters, a crown game, and a soundtrack.' }
  ]
})
</script>

<template>
  <div class="relative min-h-screen bg-paper">
    <SiteHeader :stacking="navHidden" @wish="openWish" />

    <main id="main" ref="deckRef" class="page-deck" tabindex="-1">
      <div id="top" class="deck-anchor" aria-hidden="true" />
      <div class="deck-page deck-page--paper" :style="{ '--deck-index': 0 }">
        <div class="deck-scroll" tabindex="0" role="region" aria-label="Hero page">
          <HeroSection @wish="openWish" />
        </div>
      </div>

      <div id="letter" class="deck-anchor" aria-hidden="true" />
      <div class="deck-page deck-page--paper" :style="{ '--deck-index': 1 }">
        <div class="deck-scroll" tabindex="0" role="region" aria-label="The letter">
          <LetterSection />
        </div>
      </div>

      <div id="wishes" class="deck-anchor" aria-hidden="true" />
      <div
        v-for="(wish, index) in wishes"
        :key="wish.id"
        class="deck-page deck-page--wish"
        :style="{ '--deck-index': index + 2 }"
      >
        <WishCard :wish="wish" :index="index" :total="wishes.length" />
      </div>

      <div id="game" class="deck-anchor" aria-hidden="true" />
      <div class="deck-page deck-page--paper" :style="{ '--deck-index': 8 }">
        <div class="deck-scroll" tabindex="0" role="region" aria-label="The crown game">
          <GameSection @celebrate="celebrate" />
        </div>
      </div>

      <div id="moments" class="deck-anchor" aria-hidden="true" />
      <div class="deck-page deck-page--paper" :style="{ '--deck-index': 9 }">
        <div class="deck-scroll" tabindex="0" role="region" aria-label="Family photo gallery">
          <MomentsSection />
        </div>
      </div>

      <div id="finale" class="deck-anchor" aria-hidden="true" />
      <div class="deck-page deck-page--paper" :style="{ '--deck-index': 10 }">
        <div class="deck-scroll" tabindex="0" role="region" aria-label="Finale">
          <FinaleSection @wish="openWish" />
        </div>
      </div>
    </main>

    <div class="relative z-30">
      <SiteFooter />
    </div>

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
