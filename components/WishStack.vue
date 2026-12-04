<script setup lang="ts">
import { wishes } from '~/data/wishes'

const stackRef = ref<HTMLElement | null>(null)
const mediaQuery = ref<MediaQueryList | null>(null)
const reducedMotion = ref<MediaQueryList | null>(null)
let ticking = false

function setCardStyles() {
  const stack = stackRef.value
  if (!stack) return

  const shells = Array.from(stack.querySelectorAll<HTMLElement>('.wish-shell'))
  const isDesktop = mediaQuery.value?.matches ?? false
  const reduce = reducedMotion.value?.matches ?? false

  if (!isDesktop || reduce) {
    shells.forEach((shell) => {
      const card = shell.querySelector<HTMLElement>('.wish-card')
      if (card) {
        card.style.transform = ''
        card.style.filter = ''
      }
    })
    return
  }

  shells.forEach((shell, index) => {
    const card = shell.querySelector<HTMLElement>('.wish-card')
    const nextShell = shells[index + 1]
    if (!card || !nextShell) return

    const stickyTop = Number.parseFloat(window.getComputedStyle(shell).top) || 120
    const nextTop = nextShell.getBoundingClientRect().top
    const progress = Math.min(1, Math.max(0, (window.innerHeight - nextTop) / (window.innerHeight - stickyTop)))
    const scale = 1 - progress * 0.035
    const lift = progress * -7

    card.style.transform = `translate3d(0, ${lift}px, 0) scale(${scale})`
    card.style.filter = `brightness(${1 - progress * 0.045})`
  })
}

function requestUpdate() {
  if (ticking) return
  ticking = true
  window.requestAnimationFrame(() => {
    setCardStyles()
    ticking = false
  })
}

function attach() {
  window.addEventListener('scroll', requestUpdate, { passive: true })
  window.addEventListener('resize', requestUpdate)
  requestUpdate()
}

function detach() {
  window.removeEventListener('scroll', requestUpdate)
  window.removeEventListener('resize', requestUpdate)
  setCardStyles()
}

function sync() {
  detach()
  if (mediaQuery.value?.matches && !reducedMotion.value?.matches) attach()
}

onMounted(() => {
  mediaQuery.value = window.matchMedia('(min-width: 1024px) and (min-height: 741px)')
  reducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)')
  mediaQuery.value.addEventListener('change', sync)
  reducedMotion.value.addEventListener('change', sync)
  sync()
})

onBeforeUnmount(() => {
  mediaQuery.value?.removeEventListener('change', sync)
  reducedMotion.value?.removeEventListener('change', sync)
  detach()
})
</script>

<template>
  <section id="wishes" class="relative py-24 sm:py-28 lg:py-36" aria-labelledby="wishes-title">
    <div class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div class="absolute right-0 top-1/4 size-[32rem] translate-x-1/3 rounded-full bg-cobalt/[0.07] blur-[130px]" />
    </div>

    <div class="container-wide relative">
      <div class="grid gap-8 lg:grid-cols-[1.1fr_0.62fr] lg:items-end lg:gap-16">
        <div>
          <p class="eyebrow reveal" data-reveal>
            <span class="size-1.5 rounded-full bg-lime" aria-hidden="true" />
            Five love letters, one very loved man
          </p>
          <h2 id="wishes-title" class="display reveal mt-6 text-[clamp(2.8rem,6vw,6.2rem)] leading-[0.94] text-white" data-reveal style="--reveal-delay: 80ms">
            The wish stack.<br>
            <span class="serif text-lime">Read them slowly.</span>
          </h2>
        </div>

        <div class="reveal lg:pb-2" data-reveal style="--reveal-delay: 160ms">
          <p class="max-w-md text-[15px] leading-7 text-white/50 sm:text-base sm:leading-8">
            Five voices. Five letters. One man who means the world to all of us. Scroll down and let each one land.
          </p>
          <div class="mt-6 inline-flex items-center gap-3 rounded-full border border-white/10 px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-white/40">
            <span class="flex items-center gap-1" aria-hidden="true">
              <span class="size-1 rounded-full bg-lime" />
              <span class="size-1 rounded-full bg-lime/60" />
              <span class="size-1 rounded-full bg-lime/30" />
            </span>
            Best enjoyed with a full heart
          </div>
        </div>
      </div>

      <div ref="stackRef" class="wish-stack mt-14 sm:mt-16 lg:mt-24">
        <div
          v-for="(wish, index) in wishes"
          :key="wish.id"
          class="wish-shell"
          :style="{ '--i': index }"
        >
          <WishCard :wish="wish" :index="index" :total="wishes.length" />
        </div>
      </div>

      <a href="#game" class="group flex items-center justify-center gap-3 pt-16 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/35 transition-colors hover:text-lime sm:gap-4 sm:pt-20">
        <span class="h-px w-8 bg-white/15 transition-colors group-hover:bg-lime/50 sm:w-10" aria-hidden="true" />
        The best is still to come — play the game
        <span aria-hidden="true" class="transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
        <span class="h-px w-8 bg-white/15 transition-colors group-hover:bg-lime/50 sm:w-10" aria-hidden="true" />
      </a>
    </div>
  </section>
</template>
