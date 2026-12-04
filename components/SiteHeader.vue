<script setup lang="ts">
const props = withDefaults(defineProps<{ stacking?: boolean }>(), { stacking: false })
const emit = defineEmits<{ wish: [] }>()

const mobileOpen = ref(false)
const scrolled = ref(false)

const navItems = [
  { label: 'The letter', href: '#letter' },
  { label: 'Wishes', href: '#wishes' },
  { label: 'The game', href: '#game' },
  { label: 'Moments', href: '#moments' },
  { label: 'Finale', href: '#finale' }
]

function closeMenu() {
  mobileOpen.value = false
}

watch(() => props.stacking, (stacking) => {
  if (stacking) mobileOpen.value = false
})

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
  <header
      class="fixed inset-x-0 top-0 z-50 px-4 pt-3 transition-[transform,opacity] duration-300 ease-smooth sm:px-6 sm:pt-4 lg:px-8 lg:pt-5"
      :class="props.stacking ? 'pointer-events-none -translate-y-[calc(100%+1.5rem)] opacity-0' : 'translate-y-0 opacity-100'"
    >
    <div
      class="mx-auto flex max-w-[1400px] items-center justify-between gap-3 rounded-full border px-3 py-2.5 transition-all duration-500 ease-smooth sm:px-4"
      :class="scrolled || mobileOpen
        ? 'border-ink/10 bg-white/90 shadow-[0_18px_60px_-30px_rgba(11,23,54,0.28)] backdrop-blur-2xl'
        : 'border-ink/[0.08] bg-white/70 backdrop-blur-md'"
    >
      <a href="#top" class="group flex items-center gap-3 rounded-full pr-2" aria-label="Dear Dad — back to top" @click="closeMenu">
        <span class="grid size-9 place-items-center rounded-[0.8rem] bg-royal-deep text-cream shadow-[0_0_28px_-8px_rgba(30,51,73,0.35)] transition-transform duration-500 ease-smooth group-hover:-rotate-6 sm:size-10">
          <svg viewBox="0 0 24 24" class="size-5 sm:size-[1.35rem]" fill="none" aria-hidden="true">
            <path d="M6.5 4.5h5.2c5.1 0 8.3 2.9 8.3 7.5s-3.2 7.5-8.3 7.5H6.5v-15Z" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" />
            <circle cx="18.1" cy="18.1" r="1.8" fill="currentColor" />
          </svg>
        </span>
        <span class="flex flex-col leading-none">
          <span class="font-display text-[17px] font-semibold tracking-[-0.03em] text-ink sm:text-[17px]">Dear Dad<span class="text-royal">.</span></span>
          <span class="mt-1 text-[12px] font-medium uppercase tracking-[0.14em] text-ink/60 sm:text-[12px]">Birthday edition</span>
        </span>
      </a>

      <nav class="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
        <a
          v-for="item in navItems"
          :key="item.href"
          :href="item.href"
          class="rounded-full px-4 py-2 text-[15px] font-medium text-ink/65 transition-colors duration-300 hover:bg-ink/[0.05] hover:text-ink"
        >
          {{ item.label }}
        </a>
      </nav>

      <div class="flex items-center gap-1.5">
        <button type="button" class="btn btn-royal hidden !px-4 !py-2.5 !text-[14px] sm:inline-flex" @click="emit('wish')">
          Make a wish
          <span aria-hidden="true" class="text-base leading-none">✦</span>
        </button>

        <button
          type="button"
          class="grid size-10 place-items-center rounded-full border border-ink/10 bg-white/70 text-ink transition-colors hover:bg-ink/[0.05] lg:hidden"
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
        class="mx-auto mt-2 max-w-[1400px] overflow-hidden rounded-[1.75rem] border border-ink/10 bg-white/95 p-3 shadow-[0_30px_80px_-35px_rgba(11,23,54,0.35)] backdrop-blur-2xl lg:hidden"
      >
        <nav class="flex flex-col" aria-label="Mobile navigation">
          <a
            v-for="(item, index) in navItems"
            :key="item.href"
            :href="item.href"
            class="flex items-center justify-between rounded-2xl px-4 py-3.5 text-[17px] font-medium text-ink/75 transition-colors hover:bg-ink/[0.05] hover:text-ink"
            @click="closeMenu"
          >
            {{ item.label }}
            <span class="font-mono text-[12px] text-ink/60">0{{ index + 1 }}</span>
          </a>
        </nav>
        <div class="mt-2 border-t border-ink/10 p-2 pt-4">
          <button type="button" class="btn btn-royal w-full" @click="closeMenu(); emit('wish')">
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
