<script setup lang="ts">
const emit = defineEmits<{ celebrate: [] }>()

const MAX_TRIES = 3
const SUCCESS_RADIUS = 9.2
const TARGET = { x: 42, y: 41.5 }
const CROWN_ON_HEAD = { x: 42, y: 32.5 }
const STORAGE_KEY = 'daddy-crown-best'

type GameState = 'idle' | 'playing' | 'won' | 'lost'
type MessageTone = 'idle' | 'miss' | 'win'

const boardRef = ref<HTMLDivElement | null>(null)
const attempts = ref(0)
const state = ref<GameState>('idle')
const tone = ref<MessageTone>('idle')
const message = ref('Tap Daddy’s head to crown him. You get three tries.')
const hintVisible = ref(false)
const bestScore = ref<number | null>(null)
const lastScore = ref<number | null>(null)
const boardShake = ref(false)
const crown = reactive({ x: 0, y: 0, visible: false, won: false })
let shakeTimer: ReturnType<typeof setTimeout> | undefined

const triesLeft = computed(() => Math.max(0, MAX_TRIES - attempts.value))
const isFinished = computed(() => state.value === 'won' || state.value === 'lost')

function persistBest(score: number) {
  if (bestScore.value === null || score > bestScore.value) {
    bestScore.value = score
    try {
      window.localStorage.setItem(STORAGE_KEY, String(score))
    } catch {
      // Local storage can be unavailable in private or embedded contexts.
    }
  }
}

function winGame() {
  if (state.value === 'won') return

  attempts.value = Math.max(attempts.value, 1)
  state.value = 'won'
  tone.value = 'win'
  hintVisible.value = false
  crown.x = CROWN_ON_HEAD.x
  crown.y = CROWN_ON_HEAD.y
  crown.visible = true
  crown.won = true
  lastScore.value = 100
  persistBest(100)
  message.value = 'Long live the King! That crown was made for you.'
  emit('celebrate')
}

function missCrown(x: number, y: number, distance: number) {
  crown.x = Math.min(92, Math.max(8, x))
  crown.y = Math.min(90, Math.max(8, y))
  crown.visible = true
  crown.won = false
  tone.value = 'miss'
  boardShake.value = true

  if (shakeTimer) clearTimeout(shakeTimer)
  shakeTimer = setTimeout(() => {
    boardShake.value = false
  }, 500)

  const score = Math.max(8, Math.round(100 - distance * 4.2))
  lastScore.value = score
  persistBest(score)

  const distanceToMum = Math.hypot(x - 61, y - 45)
  if (distanceToMum < 11) {
    message.value = 'That’s the queen! She already has a crown. Try the king beside her.'
  } else if (y < 32) {
    message.value = 'Wrong head! The birthday king is the handsome one seated front and centre.'
  } else if (x > 52) {
    message.value = 'You’re on the wrong side of the throne. He’s the one in white, in the middle.'
  } else if (distance < 21) {
    message.value = 'Ooh, so close! A little lower and a little more to the centre.'
  } else {
    message.value = 'The crown went flying! Try again — he’s seated in the middle.'
  }

  if (attempts.value >= MAX_TRIES) {
    state.value = 'lost'
    hintVisible.value = true
    message.value = 'Three tries, no crown! The king is the man seated front and centre. Want another go?'
  }
}

function placeCrown(event: MouseEvent) {
  if (isFinished.value || !boardRef.value) return

  if (state.value === 'idle') state.value = 'playing'
  attempts.value += 1

  const rect = boardRef.value.getBoundingClientRect()
  const x = ((event.clientX - rect.left) / rect.width) * 100
  const y = ((event.clientY - rect.top) / rect.height) * 100
  const distance = Math.hypot(x - TARGET.x, y - TARGET.y)

  if (distance <= SUCCESS_RADIUS) {
    winGame()
    return
  }

  missCrown(x, y, distance)
}

function onBoardKeydown(event: KeyboardEvent) {
  if (event.key !== 'Enter' && event.key !== ' ') return
  event.preventDefault()
  if (!isFinished.value) winGame()
}

function toggleHint() {
  hintVisible.value = !hintVisible.value
  if (hintVisible.value) message.value = 'Psst… he’s the one seated right in the middle, holding everyone together.'
}

function resetGame() {
  attempts.value = 0
  state.value = 'idle'
  tone.value = 'idle'
  message.value = 'Tap Daddy’s head to crown him. You get three tries.'
  hintVisible.value = false
  lastScore.value = null
  crown.visible = false
  crown.won = false
}

onMounted(() => {
  try {
    const saved = Number(window.localStorage.getItem(STORAGE_KEY))
    if (Number.isFinite(saved) && saved > 0) bestScore.value = saved
  } catch {
    // Ignore unavailable storage.
  }
})

onBeforeUnmount(() => {
  if (shakeTimer) clearTimeout(shakeTimer)
})
</script>

<template>
  <section id="game" class="relative overflow-hidden border-t border-ink/10 py-20 sm:py-24 lg:py-28" aria-labelledby="game-title">
    <div class="pointer-events-none absolute -left-32 top-1/3 size-[28rem] rounded-full bg-clay/[0.06] blur-[130px]" aria-hidden="true" />
    <div class="pointer-events-none absolute -right-40 top-10 size-[32rem] rounded-full bg-royal/[0.06] blur-[140px]" aria-hidden="true" />

    <div class="container-wide relative">
      <div
        class="relative overflow-hidden rounded-[2.25rem] border border-ink/10 bg-white px-4 py-8 text-ink shadow-[0_45px_120px_-55px_rgba(11,23,54,0.35)] sm:rounded-[3rem] sm:px-8 sm:py-8 lg:px-12 lg:py-6"
      >
        <div class="pointer-events-none absolute inset-0 opacity-[0.08]" aria-hidden="true" style="background-image: radial-gradient(currentColor 0.8px, transparent 0.8px); background-size: 18px 18px;" />
        <div class="pointer-events-none absolute -right-20 -top-24 size-[24rem] rounded-full border border-ink/10" aria-hidden="true" />
        <div class="pointer-events-none absolute -bottom-32 -left-20 size-[24rem] rounded-full border border-ink/10" aria-hidden="true" />

        <div class="game-layout relative">
          <div class="game-intro">
            <p class="eyebrow-dark">
              <span class="size-1.5 rounded-full bg-ink/60" aria-hidden="true" />
              One more reason to smile
            </p>

            <h2 id="game-title" class="display mt-6 text-[clamp(2.2rem,5.5vw,5.2rem)] leading-[0.93]">
              Every king<br>
              needs a <span class="serif">crown.</span>
            </h2>

            <p class="mt-6 hidden max-w-md text-[18px] leading-8 text-ink/65 sm:block sm:text-[19px] sm:leading-9">
              He has spent a lifetime putting crowns on everyone else. Now it’s our turn. Find Daddy in the photo and crown him in three tries.
            </p>
            <p class="mt-4 max-w-md text-[16px] leading-6 text-ink/65 sm:hidden">
              Find Daddy in the photo and tap his head to crown him. Three tries.
            </p>
          </div>

          <div class="game-score">
            <div class="rounded-[1.6rem] bg-royal-deep p-5 text-cream shadow-[0_22px_50px_-24px_rgba(30,51,73,0.35)] sm:p-6">
              <div class="flex items-center justify-between gap-4">
                <span class="text-[12px] font-bold uppercase tracking-[0.14em] text-white/55">The royal scorecard</span>
                <span class="rounded-full border border-white/10 px-3 py-1.5 text-[12px] font-bold uppercase tracking-[0.15em] text-white/60">
                  {{ isFinished ? 'Round over' : `${triesLeft} ${triesLeft === 1 ? 'try' : 'tries'} left` }}
                </span>
              </div>

              <div class="mt-4 flex items-center gap-2" aria-label="Attempts remaining">
                <CrownIcon
                  v-for="tryIndex in MAX_TRIES"
                  :key="tryIndex"
                  class="h-5 w-7 transition-opacity duration-300"
                  :class="state === 'won' ? 'text-white' : tryIndex <= attempts ? 'text-white/20' : 'text-sky'"
                />
                <span class="ml-auto text-[12px] font-semibold uppercase tracking-[0.14em] text-white/55">
                  <template v-if="bestScore !== null">Best {{ bestScore }}%</template>
                  <template v-else>Three tries</template>
                </span>
              </div>

              <p class="mt-5 min-h-[3.5rem] font-serif text-[1.7rem] italic leading-[1.2] sm:text-[1.95rem]" :class="tone === 'win' ? 'text-white' : tone === 'miss' ? 'text-white/75' : 'text-sky'" aria-live="polite">
                {{ message }}
              </p>

              <div class="mt-4 flex flex-wrap items-center gap-3">
                <button v-if="!isFinished" type="button" class="btn btn-white !px-5 !py-2.5 !text-[14px]" @click="toggleHint">
                  {{ hintVisible ? 'Hide hint' : 'Need a hint?' }}
                </button>
                <button v-else type="button" class="btn btn-white !px-5 !py-2.5 !text-[14px]" @click="resetGame">
                  {{ state === 'won' ? 'Crown him again' : 'Try again' }}
                  <span aria-hidden="true">↻</span>
                </button>
                <span v-if="lastScore !== null && state !== 'won'" class="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/55">
                  Closest attempt: {{ lastScore }}%
                </span>
              </div>
            </div>

            <p class="mt-5 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-ink/65">
              <span aria-hidden="true">✦</span>
              A little game, a lot of love. No crown required — just tap.
            </p>
          </div>

          <div class="game-board-area relative mx-auto w-full max-w-[32rem]">
            <div class="pointer-events-none absolute -inset-3 rotate-2 rounded-[2.4rem] border border-ink/15" aria-hidden="true" />

            <div
              ref="boardRef"
              class="group relative aspect-square touch-manipulation select-none overflow-hidden rounded-[2rem] bg-sky shadow-[0_30px_80px_-35px_rgba(11,23,54,0.35)] ring-1 ring-ink/10"
              :class="{ 'game-shake': boardShake, 'cursor-crosshair': !isFinished, 'cursor-default': isFinished }"
              role="button"
              tabindex="0"
              :aria-label="'Crown the birthday king. Tap Daddy’s head to place the crown, or press Enter to crown him automatically.'"
              @click="placeCrown"
              @keydown="onBoardKeydown"
            >
              <img
                :src="'images/family-six.webp'"
                alt="The whole family gathered around Daddy"
                class="pointer-events-none absolute inset-0 h-full w-full object-cover"
                draggable="false"
                width="696"
                height="685"
                loading="eager"
                decoding="async"
              >
              <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-ink/15" aria-hidden="true" />

              <div class="pointer-events-none absolute inset-x-4 top-4 flex items-start justify-between gap-3 sm:inset-x-5 sm:top-5">
                <span class="rounded-full border border-white/60 bg-white/85 px-3 py-2 text-[12px] font-bold uppercase tracking-[0.13em] text-ink/70 backdrop-blur-md sm:text-[12px]">
                  The crown challenge
                </span>
                <span class="grid size-9 place-items-center rounded-full border border-white/60 bg-white/85 text-royal backdrop-blur-md">
                  <CrownIcon class="h-4 w-5" />
                </span>
              </div>

              <span
                v-if="hintVisible"
                class="game-hint pointer-events-none"
                :style="{ left: `${TARGET.x}%`, top: `${TARGET.y}%` }"
                aria-hidden="true"
              />

              <div
                v-if="crown.visible"
                class="pointer-events-none absolute z-10 transition-all duration-500 ease-smooth"
                :class="{ 'crown-drop': crown.visible }"
                :style="{ left: `${crown.x}%`, top: `${crown.y}%` }"
                :key="attempts"
                aria-hidden="true"
              >
                <CrownIcon class="w-16 text-[#B08A57] drop-shadow-[0_10px_16px_rgba(0,0,0,0.6)] sm:w-20" />
              </div>

              <div class="pointer-events-none absolute inset-x-4 bottom-4 z-20 flex items-end justify-between gap-3 sm:inset-x-5 sm:bottom-5">
                <span class="rounded-full bg-white px-3.5 py-2 text-[12px] font-extrabold uppercase tracking-[0.15em] text-royal sm:text-[12px]">
                  {{ state === 'won' ? 'Crowned beautifully' : 'Tap his head to place the crown' }}
                </span>
                <span class="hidden text-[12px] font-semibold uppercase tracking-[0.15em] text-white/60 sm:block">
                  {{ state === 'won' ? '100% royal' : 'Spot the birthday king' }}
                </span>
              </div>

              <div v-if="state === 'won'" class="pointer-events-none absolute inset-0" aria-hidden="true">
                <span class="game-sparkle left-[19%] top-[28%]">✦</span>
                <span class="game-sparkle left-[69%] top-[22%]" style="animation-delay: -0.7s">✦</span>
                <span class="game-sparkle left-[35%] top-[58%]" style="animation-delay: -1.2s">✦</span>
                <span class="game-sparkle left-[75%] top-[55%]" style="animation-delay: -0.4s">✦</span>
              </div>
            </div>

            <div class="mt-4 flex items-center justify-between gap-4 px-1">
              <p class="text-[12px] font-semibold uppercase tracking-[0.16em] text-ink/65">
                {{ state === 'won' ? 'The crown is where it belongs' : 'Three taps. One king.' }}
              </p>
              <button
                v-if="!isFinished"
                type="button"
                class="text-[12px] font-bold uppercase tracking-[0.14em] text-ink/60 underline decoration-ink/20 underline-offset-4 transition-colors hover:text-ink"
                @click="winGame()"
              >
                Crown him for me
              </button>
            </div>

            <div class="pointer-events-none absolute -right-2 -top-3 rotate-6 rounded-full bg-royal-deep px-3 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-cream shadow-lg sm:-right-4 sm:text-[12px]">
              Game on
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.game-layout {
  display: grid;
  gap: 2rem;
}

.game-intro {
  order: 1;
}

.game-board-area {
  order: 2;
}

.game-score {
  order: 3;
}

@media (min-width: 1024px) {
  .game-layout {
    grid-template-columns: minmax(0, 0.82fr) minmax(0, 1.18fr);
    grid-template-areas:
      'intro board'
      'score board';
    align-items: center;
    column-gap: 4rem;
    row-gap: 2rem;
  }

  .game-intro {
    grid-area: intro;
    order: initial;
    align-self: end;
  }

  .game-board-area {
    grid-area: board;
    order: initial;
    align-self: center;
  }

  .game-score {
    grid-area: score;
    order: initial;
    align-self: start;
  }
}

.game-hint {
  width: 23%;
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  border: 2px dashed rgba(176, 138, 87, 0.95);
  border-radius: 9999px;
  box-shadow:
    0 0 0 8px rgba(176, 138, 87, 0.12),
    0 0 40px rgba(176, 138, 87, 0.25);
  animation: hint-pulse 1.5s ease-in-out infinite;
}

.crown-drop {
  animation: crown-drop 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) both;
}

.game-shake {
  animation: game-shake 0.42s ease-in-out;
}

.game-sparkle {
  position: absolute;
  color: #B08A57;
  font-size: 1.4rem;
  animation: sparkle-pop 1.7s ease-in-out infinite;
  text-shadow: 0 0 18px rgba(176, 138, 87, 0.6);
}

@keyframes hint-pulse {
  0%,
  100% {
    opacity: 0.55;
    transform: translate(-50%, -50%) scale(0.92);
  }
  50% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1.04);
  }
}

@keyframes crown-drop {
  0% {
    opacity: 0;
    transform: translate(-50%, -130%) scale(0.55) rotate(-18deg);
  }
  70% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1.1) rotate(4deg);
  }
  100% {
    transform: translate(-50%, -50%) scale(1) rotate(0);
  }
}

@keyframes game-shake {
  0%,
  100% {
    transform: translateX(0);
  }
  20% {
    transform: translateX(-5px) rotate(-0.4deg);
  }
  40% {
    transform: translateX(4px) rotate(0.4deg);
  }
  60% {
    transform: translateX(-3px);
  }
  80% {
    transform: translateX(2px);
  }
}

@keyframes sparkle-pop {
  0%,
  100% {
    opacity: 0.2;
    transform: scale(0.7) rotate(0deg);
  }
  50% {
    opacity: 1;
    transform: scale(1.15) rotate(20deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .game-hint,
  .crown-drop,
  .game-shake,
  .game-sparkle {
    animation: none !important;
  }
}
</style>
