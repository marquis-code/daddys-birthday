<script setup lang="ts">
const emit = defineEmits<{ wish: [] }>()

const mobileOpen = ref(false)
const scrolled = ref(false)

const navItems = [
  { label: 'The letter', href: '#letter' },
  { label: 'Wishes', href: '#wishes' },
  { label: 'The game', href: '#game' },
  { label: 'Moments', href: '#moments' }
]

function closeMenu() {
  mobileOpen.value = false
}

function onScroll() {
  scrolled.value = window.scrollY > 16
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') closeMenu()
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4 lg:px-8 lg:pt-5">
    <div
      class="mx-auto flex max-w-[1400px] items-center justify-between gap-3 rounded-full border px-3 py-2.5 transition-all duration-500 ease-smooth sm:px-4"
      :class="scrolled || mobileOpen
        ? 'border-white/10 bg-ink/85 shadow-[0_18px_60px_-24px_rgba(0,0,0,0.9)] backdrop-blur-2xl'
        : 'border-white/[0.09] bg-white/[0.035] backdrop-blur-md'"
    >
      <a href="#top" class="group flex items-center gap-3 rounded-full pr-2" aria-label="Dear Dad — back to top" @click="closeMenu">
        <span class="grid size-9 place-items-center rounded-[0.8rem] bg-lime text-ink shadow-[0_0_28px_-8px_rgba(216,255,83,0.8)] transition-transform duration-500 ease-smooth group-hover:-rotate-6 sm:size-10">
          <svg viewBox="0 0 24 24" class="size-5 sm:size-[1.35rem]" fill="none" aria-hidden="true">
            <path d="M6.5 4.5h5.2c5.1 0 8.3 2.9 8.3 7.5s-3.2 7.5-8.3 7.5H6.5v-15Z" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" />
            <circle cx="18.1" cy="18.1" r="1.8" fill="currentColor" />
          </svg>
        </span>
        <span class="flex flex-col leading-none">
          <span class="font-display text-[15px] font-semibold tracking-[-0.03em] text-white sm:text-base">Dear Dad<span class="text-lime">.</span></span>
          <span class="mt-1 text-[8px] font-medium uppercase tracking-[0.2em] text-white/40 sm:text-[9px]">Birthday edition</span>
        </span>
      </a>

      <nav class="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
        <a
          v-for="item in navItems"
          :key="item.href"
          :href="item.href"
          class="rounded-full px-4 py-2 text-[13px] font-medium text-white/55 transition-colors duration-300 hover:bg-white/[0.06] hover:text-white"
        >
          {{ item.label }}
        </a>
      </nav>

      <div class="flex items-center gap-1.5">
        <button type="button" class="btn btn-lime hidden !px-4 !py-2.5 !text-xs sm:inline-flex" @click="emit('wish')">
          Make a wish
          <span aria-hidden="true" class="text-base leading-none">✦</span>
        </button>

        <button
          type="button"
          class="grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white transition-colors hover:bg-white/10 lg:hidden"
          :aria-expanded="mobileOpen"
          aria-controls="mobile-navigation"
          :aria-label="mobileOpen ? 'Close menu' : 'Open menu'"
          @click="mobileOpen = !mobileOpen"
        >
          <svg v-if="!mobileOpen" viewBox="0 0 24 24" class="size-5" fill="none" aria-hidden="true">
            <path d="M5 8h14M5 16h14" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
          </svg>
          <svg v-else viewBox="0 0 24 24" class="size-5" fill="none" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
          </svg>
        </button>
      </div>
    </div>

    <Transition name="menu">
      <div
        v-if="mobileOpen"
        id="mobile-navigation"
        class="mx-auto mt-2 max-w-[1400px] overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#11130e]/95 p-3 shadow-[0_30px_80px_-24px_rgba(0,0,0,0.95)] backdrop-blur-2xl lg:hidden"
      >
        <nav class="flex flex-col" aria-label="Mobile navigation">
          <a
            v-for="(item, index) in navItems"
            :key="item.href"
            :href="item.href"
            class="flex items-center justify-between rounded-2xl px-4 py-3.5 text-[15px] font-medium text-white/75 transition-colors hover:bg-white/[0.06] hover:text-white"
            @click="closeMenu"
          >
            {{ item.label }}
            <span class="font-mono text-[10px] text-white/30">0{{ index + 1 }}</span>
          </a>
        </nav>
        <div class="mt-2 border-t border-white/10 p-2 pt-4">
          <button type="button" class="btn btn-lime w-full" @click="closeMenu(); emit('wish')">
            Make a wish
            <span aria-hidden="true">✦</span>
          </button>
        </div>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.menu-enter-active,
.menu-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-8px) scale(0.985);
}
</style>
