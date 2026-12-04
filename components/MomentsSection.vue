<script setup lang="ts">
const moments = [
  {
    src: 'images/family-five.webp',
    alt: 'Daddy and Mummy with three of their sons in white outfits',
    caption: 'The whole crew.',
    tag: 'Family',
    position: 'center 22%'
  },
  {
    src: 'images/parents-christmas.webp',
    alt: 'Daddy and Mummy dressed in matching burgundy outfits outside a Christmas-decorated building',
    caption: 'Christmas, together.',
    tag: 'The holidays',
    position: 'center 20%'
  },
  {
    src: 'images/family-four.webp',
    alt: 'Daddy and Mummy with two of their daughters in royal blue outfits',
    caption: 'His girls.',
    tag: 'Sunday best',
    position: 'center 22%'
  },
  {
    src: 'images/parents-car.webp',
    alt: 'Daddy and Mummy laughing together beside a silver car',
    caption: 'Still laughing together.',
    tag: 'Just us',
    position: 'center 18%'
  },
  {
    src: 'images/selfie.webp',
    alt: 'A close-up selfie of Daddy and Mummy smiling together outdoors',
    caption: 'Caught in the moment.',
    tag: 'Real life',
    position: 'center 20%'
  },
  {
    src: 'images/worship.webp',
    alt: 'Daddy worshipping with his family at church',
    caption: 'A heart full of praise.',
    tag: 'Faith',
    position: 'center 40%'
  }
]

const activeIndex = ref(0)
const activeMoment = computed(() => moments[activeIndex.value])

// Keep the selected photo centered and fan the rest evenly to either side.
const fanSlots = computed(() => {
  const slots = [-1, 1, -2, 2, -3]
  const map: Record<number, number> = { [activeIndex.value]: 0 }

  for (let step = 0; step < moments.length - 1; step += 1) {
    const cardIndex = (activeIndex.value + step + 1) % moments.length
    map[cardIndex] = slots[step] ?? 0
  }

  return map
})

function cardStyle(index: number) {
  const offset = fanSlots.value[index] ?? 0
  const abs = Math.abs(offset)
  return {
    '--offset': offset,
    '--abs': abs,
    zIndex: index === activeIndex.value ? 60 : 40 - abs
  } as Record<string, string | number>
}

function select(index: number) {
  activeIndex.value = index
}

function step(delta: number) {
  activeIndex.value = (activeIndex.value + delta + moments.length) % moments.length
}

async function selectAndFocus(index: number) {
  activeIndex.value = index
  await nextTick()
  document.getElementById(`gallery-photo-${index}`)?.focus({ preventScroll: true })
}

function moveFocus(from: number, delta: number) {
  selectAndFocus((from + delta + moments.length) % moments.length)
}
</script>

<template>
  <section id="moments" class="relative overflow-hidden border-t border-ink/10 py-24 sm:py-28 lg:py-36" aria-labelledby="moments-title">
    <div class="pointer-events-none absolute -right-40 top-20 size-[30rem] rounded-full bg-clay/[0.055] blur-[120px]" aria-hidden="true" />

    <div class="container-wide relative">
      <div class="grid gap-8 lg:grid-cols-[1.05fr_0.66fr] lg:items-end lg:gap-16">
        <div>
          <p class="eyebrow">
            <span class="size-1.5 rounded-full bg-royal" aria-hidden="true" />
            A life in pictures
          </p>
          <h2 id="moments-title" class="display mt-6 text-[clamp(2.8rem,6vw,6.2rem)] leading-[0.94] text-ink">
            Our favourite<br>
            <span class="serif text-royal">frames.</span>
          </h2>
        </div>

        <div class="lg:pb-2">
          <p class="max-w-md text-[18px] leading-8 text-ink/65 sm:text-[19px] sm:leading-9">
            The big celebrations, the quiet Sundays, and all the beautiful in-between. A few moments from a lifetime of them.
          </p>
        </div>
      </div>

      <div class="mt-10 rounded-[2rem] border border-ink/10 bg-cream/55 px-3 pb-8 pt-7 sm:mt-12 sm:rounded-[2.75rem] sm:px-8 sm:pb-10 sm:pt-9 lg:mt-14 lg:px-10">
        <p class="text-center text-[13px] font-medium tracking-[0.02em] text-ink/60">
          Select a photograph to bring it forward
        </p>

        <div
          class="gallery-fan relative mx-auto mt-3 sm:mt-4"
          role="group"
          aria-label="Family photo gallery. Select a photo to bring it forward."
        >
          <button
            v-for="(moment, index) in moments"
            :id="`gallery-photo-${index}`"
            :key="moment.src"
            type="button"
            class="gallery-card"
            :class="{ 'is-active': index === activeIndex }"
            :style="cardStyle(index)"
            :aria-label="`View photo ${index + 1}: ${moment.alt}`"
            :aria-pressed="index === activeIndex"
            @click="select(index)"
            @keydown.left.prevent="moveFocus(index, -1)"
            @keydown.right.prevent="moveFocus(index, 1)"
            @keydown.home.prevent="selectAndFocus(0)"
            @keydown.end.prevent="selectAndFocus(moments.length - 1)"
          >
            <span class="block h-full w-full overflow-hidden rounded-[0.9rem]">
              <img
                :src="moment.src"
                alt=""
                :style="{ objectPosition: moment.position }"
                class="h-full w-full object-cover"
                loading="eager"
                decoding="async"
                draggable="false"
              >
            </span>
            <span class="gallery-number" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
          </button>
        </div>

        <div class="mx-auto mt-2 min-h-[5.5rem] max-w-2xl text-center sm:min-h-[6.5rem]" aria-live="polite">
          <p class="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink/55">
            {{ activeMoment.tag }}
            <span class="mx-2 text-ink/30" aria-hidden="true">·</span>
            {{ String(activeIndex + 1).padStart(2, '0') }} / {{ String(moments.length).padStart(2, '0') }}
          </p>
          <p class="mt-2.5 font-serif text-[2rem] italic leading-[1.15] text-ink sm:text-[2.5rem]">
            {{ activeMoment.caption }}
          </p>
        </div>

        <div class="mt-5 flex flex-col items-center gap-4">
          <div class="flex items-center justify-center gap-4">
            <button
              type="button"
              class="grid size-11 place-items-center rounded-full border border-ink/15 bg-white/70 text-ink/65 transition-colors hover:border-ink/30 hover:bg-white hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal"
              aria-label="Previous photograph"
              @click="step(-1)"
            >
              <svg viewBox="0 0 20 20" class="size-4" fill="none" aria-hidden="true">
                <path d="M11.5 5 6.5 10l5 5M6.5 10h8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>

            <span class="min-w-[4.5rem] text-center text-[13px] font-medium tabular-nums text-ink/60">
              {{ String(activeIndex + 1).padStart(2, '0') }} / {{ String(moments.length).padStart(2, '0') }}
            </span>

            <button
              type="button"
              class="grid size-11 place-items-center rounded-full border border-ink/15 bg-white/70 text-ink/65 transition-colors hover:border-ink/30 hover:bg-white hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal"
              aria-label="Next photograph"
              @click="step(1)"
            >
              <svg viewBox="0 0 20 20" class="size-4" fill="none" aria-hidden="true">
                <path d="M8.5 5l5 5-5 5m5-5h-8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
          </div>

          <div class="flex max-w-full items-center justify-center gap-2" role="group" aria-label="Choose a photograph">
            <button
              v-for="(moment, index) in moments"
              :key="`thumb-${moment.src}`"
              type="button"
              class="gallery-thumb"
              :class="{ 'is-active': index === activeIndex }"
              :aria-label="`Show photograph ${index + 1}: ${moment.caption}`"
              :aria-pressed="index === activeIndex"
              @click="select(index)"
            >
              <img
                :src="moment.src"
                alt=""
                :style="{ objectPosition: moment.position }"
                class="h-full w-full object-cover"
                loading="eager"
                decoding="async"
                draggable="false"
              >
            </button>
          </div>
        </div>
      </div>

      <div class="mt-12 flex flex-col items-start justify-between gap-5 border-t border-ink/10 pt-7 sm:flex-row sm:items-center">
        <p class="max-w-md font-serif text-[1.55rem] italic leading-snug text-ink/60 sm:text-[1.8rem]">
          “A thousand moments, and still not enough frames.”
        </p>
        <a href="#finale" class="text-link">
          One last thing
          <svg viewBox="0 0 20 20" class="size-4" fill="none" aria-hidden="true">
            <path d="M4 10h11m-4.5-4.5L15 10l-4.5 4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.gallery-fan {
  --fan-spread: clamp(3.25rem, 7vw, 5.2rem);
  --fan-arc: 0.55rem;
  --fan-angle: 5.5deg;
  position: relative;
  isolation: isolate;
  height: clamp(19rem, 38vw, 31rem);
  max-width: 76rem;
}

.gallery-fan::before {
  content: '';
  position: absolute;
  left: 50%;
  top: 48%;
  width: min(100%, 68rem);
  aspect-ratio: 2.2 / 1;
  transform: translate(-50%, -50%);
  border: 1px solid rgba(29, 42, 56, 0.1);
  border-radius: 50%;
  pointer-events: none;
}

.gallery-fan::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 3%;
  width: min(48rem, 76%);
  height: 4.5rem;
  transform: translateX(-50%);
  border-radius: 50%;
  background: radial-gradient(ellipse, rgba(29, 42, 56, 0.16), transparent 68%);
  filter: blur(14px);
  pointer-events: none;
}

.gallery-card {
  position: absolute;
  left: 50%;
  top: 50%;
  width: clamp(12rem, 22vw, 17.5rem);
  aspect-ratio: 4 / 5;
  padding: clamp(0.35rem, 0.55vw, 0.55rem);
  border: 1px solid rgba(29, 42, 56, 0.14);
  border-radius: clamp(1rem, 1.3vw, 1.35rem);
  background: #fffdf8;
  box-shadow: 0 18px 44px -26px rgba(29, 42, 56, 0.42);
  transform:
    translate(-50%, -50%)
    translateX(calc(var(--offset) * var(--fan-spread)))
    translateY(calc(var(--abs) * var(--fan-arc)))
    rotate(calc(var(--offset) * var(--fan-angle)));
  transform-origin: 50% 82%;
  transition:
    transform 0.65s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.35s ease,
    border-color 0.35s ease,
    opacity 0.35s ease;
  cursor: pointer;
  opacity: 0.9;
  will-change: transform;
}

.gallery-card:hover {
  opacity: 1;
  box-shadow: 0 22px 50px -24px rgba(29, 42, 56, 0.48);
}

.gallery-card.is-active {
  z-index: 60;
  opacity: 1;
  border-color: rgba(49, 85, 120, 0.7);
  box-shadow:
    0 32px 74px -30px rgba(29, 42, 56, 0.5),
    0 0 0 1px rgba(49, 85, 120, 0.12);
  transform: translate(-50%, -50%) translateY(-1.1rem) scale(1.08);
}

.gallery-card:focus-visible {
  outline: 3px solid #315578;
  outline-offset: 4px;
}

.gallery-card img {
  pointer-events: none;
  user-select: none;
}

.gallery-number {
  position: absolute;
  left: 0.9rem;
  top: 0.9rem;
  display: inline-flex;
  min-width: 2.25rem;
  height: 1.5rem;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  background: rgba(255, 253, 248, 0.9);
  box-shadow: 0 4px 14px rgba(29, 42, 56, 0.12);
  color: rgba(29, 42, 56, 0.65);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.1em;
  line-height: 1;
  pointer-events: none;
  backdrop-filter: blur(5px);
}

.gallery-card.is-active .gallery-number {
  background: #1e3349;
  color: #f8f6f1;
}

.gallery-thumb {
  width: 2.75rem;
  height: 2.75rem;
  flex: none;
  overflow: hidden;
  border: 1px solid rgba(29, 42, 56, 0.14);
  border-radius: 0.7rem;
  background: #fffdf8;
  opacity: 0.64;
  transition: opacity 0.25s ease, border-color 0.25s ease, transform 0.25s ease;
}

.gallery-thumb:hover,
.gallery-thumb.is-active {
  opacity: 1;
}

.gallery-thumb.is-active {
  border-color: #315578;
  transform: translateY(-2px);
}

.gallery-thumb:focus-visible {
  outline: 3px solid #315578;
  outline-offset: 3px;
}

@media (max-width: 639px) {
  .gallery-fan {
    --fan-spread: 2.3rem;
    --fan-angle: 6deg;
    height: 18rem;
  }

  .gallery-card {
    width: clamp(10rem, 46vw, 12rem);
  }
}

@media (prefers-reduced-motion: reduce) {
  .gallery-card,
  .gallery-thumb {
    transition: none;
  }
}
</style>
