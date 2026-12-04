<script setup lang="ts">
const emit = defineEmits<{ celebrate: [] }>()

const AUDIO_PREVIEW = 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/66/f3/cb/66f3cb3e-9c63-55f6-7280-b715d4a523dc/mzaf_7368096523019943135.plus.aac.p.m4a'
const FULL_SONG_URL = 'https://www.youtube.com/watch?v=XS4ZTYn_2EY'
const SONG_TITLE = 'Happy Birthday'
const SONG_ARTISTS = 'Simi · Adekunle Gold · Deja'

const audioEl = ref<HTMLAudioElement | null>(null)
const gateRef = ref<HTMLElement | null>(null)
const enterButton = ref<HTMLButtonElement | null>(null)
const gateOpen = ref(true)
const isPlaying = ref(false)
const progress = ref(0)
const gateError = ref('')
const playerNotice = ref('')
let previousOverflow = ''
let closeTimer: ReturnType<typeof setTimeout> | undefined

const progressStyle = computed(() => ({ width: `${progress.value}%` }))

function updateProgress() {
  const audio = audioEl.value
  if (!audio || !audio.duration || Number.isNaN(audio.duration)) {
    progress.value = 0
    return
  }
  progress.value = Math.min(100, (audio.currentTime / audio.duration) * 100)
}

async function playAudio() {
  const audio = audioEl.value
  if (!audio) return false
  try {
    audio.volume = 0.55
    await audio.play()
    playerNotice.value = ''
    return true
  } catch {
    return false
  }
}

async function enterWithMusic() {
  gateError.value = ''
  const started = await playAudio()

  if (!started) {
    gateError.value = 'The music needs one more tap. Try again, or come in quietly.'
    return
  }

  closeGate(true)
}

function enterQuietly() {
  closeGate(false)
}

function setPageInert(inert: boolean) {
  const root = document.getElementById('__nuxt')
  if (!root) return
  if (inert) root.setAttribute('inert', '')
  else root.removeAttribute('inert')
}

function closeGate(withConfetti: boolean) {
  if (!gateOpen.value) return
  gateOpen.value = false
  document.body.style.overflow = previousOverflow
  setPageInert(false)

  if (withConfetti) {
    closeTimer = setTimeout(() => emit('celebrate'), 220)
  }

  nextTick(() => {
    const main = document.querySelector<HTMLElement>('main')
    main?.focus({ preventScroll: true })
  })
}

async function togglePlayback() {
  const audio = audioEl.value
  if (!audio) return

  if (audio.paused) {
    const started = await playAudio()
    if (!started) playerNotice.value = 'Tap play once more to start the music.'
  } else {
    audio.pause()
  }
}

function onAudioError() {
  gateError.value = 'The soundtrack could not load, but the celebration can still go on.'
  playerNotice.value = 'Soundtrack unavailable — open the full song instead.'
}

function onKeydown(event: KeyboardEvent) {
  if (!gateOpen.value) return

  if (event.key === 'Escape') {
    event.preventDefault()
    enterQuietly()
    return
  }

  if (event.key !== 'Tab' || !gateRef.value) return

  const focusables = Array.from(
    gateRef.value.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]')
  )
  const first = focusables[0]
  const last = focusables[focusables.length - 1]
  if (!first || !last) return

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

onMounted(async () => {
  previousOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  window.addEventListener('keydown', onKeydown)
  setPageInert(true)
  await nextTick()
  enterButton.value?.focus()

  // Try unmuted autoplay first. Most browsers will block this until a tap,
  // which is exactly why the sound-on welcome card is here.
  const started = await playAudio()
  if (started) closeGate(true)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  if (closeTimer) clearTimeout(closeTimer)
  if (gateOpen.value) {
    document.body.style.overflow = previousOverflow
    setPageInert(false)
  }
})
</script>

<template>
  <div>
    <audio
      ref="audioEl"
      class="sr-only"
      preload="auto"
      loop
      :src="AUDIO_PREVIEW"
      @play="isPlaying = true"
      @pause="isPlaying = false"
      @ended="isPlaying = false"
      @timeupdate="updateProgress"
      @durationchange="updateProgress"
      @error="onAudioError"
    />

    <Teleport to="body">
      <Transition name="gate">
        <div
          v-if="gateOpen"
          id="sound-gate"
          ref="gateRef"
          class="fixed inset-0 z-[95] overflow-y-auto bg-[#070807]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sound-gate-title"
          aria-describedby="sound-gate-description"
        >
          <div class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <div class="hero-glow absolute inset-0 opacity-80" />
            <div class="dot-grid absolute inset-0 opacity-40" />
            <div class="absolute left-1/2 top-1/2 size-[52rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.045]" />
            <div class="absolute left-1/2 top-1/2 size-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-lime/[0.08]" />
          </div>

          <div class="relative flex min-h-full items-center justify-center px-5 py-8 sm:px-6 sm:py-12">
            <div class="w-full max-w-[32rem] text-center">
              <div class="relative mx-auto grid size-[7.5rem] place-items-center sm:size-[9.5rem]">
                <div class="gate-vinyl absolute inset-0 rounded-full bg-[repeating-radial-gradient(circle_at_center,#1c2017_0_2px,#0b0c09_2px_5px)] shadow-[0_26px_60px_-20px_rgba(0,0,0,0.95)] ring-1 ring-white/15">
                  <div class="absolute inset-[34%] grid place-items-center rounded-full bg-lime text-ink shadow-[0_0_30px_rgba(216,255,83,0.2)]">
                    <CrownIcon class="w-7 text-ink sm:w-8" />
                  </div>
                  <span class="absolute inset-0 rounded-full border border-white/[0.08]" />
                </div>
                <span class="absolute -right-1 -top-2 text-2xl text-lime" aria-hidden="true">✦</span>
                <span class="absolute -bottom-3 -left-1 text-lg text-clay" aria-hidden="true">✦</span>
              </div>

              <p class="eyebrow mt-7">
                <span class="size-1.5 animate-pulse rounded-full bg-lime" aria-hidden="true" />
                A birthday surprise
              </p>

              <h2 id="sound-gate-title" class="display mt-5 text-[clamp(2.8rem,8vw,4.7rem)] leading-[0.9] text-white">
                Sound on,<br>
                <span class="serif text-lime">party starts.</span>
              </h2>

              <p id="sound-gate-description" class="mx-auto mt-5 max-w-sm text-[13px] leading-6 text-white/50 sm:text-sm sm:leading-7">
                A little soundtrack for the birthday king. Browsers need one tap before the music can play.
              </p>

              <div class="glass-panel mx-auto mt-7 rounded-[1.6rem] p-2 sm:max-w-md">
                <div class="flex items-center gap-3 px-3 py-3 text-left">
                  <span class="grid size-9 shrink-0 place-items-center rounded-full bg-lime/12 text-lime" aria-hidden="true">
                    <CrownIcon class="w-5" />
                  </span>
                  <div class="min-w-0 flex-1">
                    <p class="truncate text-[12px] font-semibold text-white">{{ SONG_TITLE }}</p>
                    <p class="truncate text-[10px] text-white/42">{{ SONG_ARTISTS }}</p>
                  </div>
                  <span class="rounded-full border border-white/10 px-2.5 py-1 text-[7px] font-bold uppercase tracking-[0.14em] text-white/35 sm:text-[8px]">
                    Official preview
                  </span>
                </div>

                <button ref="enterButton" type="button" class="btn btn-lime w-full" @click="enterWithMusic">
                  <svg viewBox="0 0 20 20" class="size-4" fill="currentColor" aria-hidden="true">
                    <path d="M6.8 4.6a1 1 0 0 1 1.5-.86l8.1 5.4a1 1 0 0 1 0 1.72l-8.1 5.4a1 1 0 0 1-1.5-.86V4.6Z" />
                  </svg>
                  Play the song &amp; enter
                </button>

                <button
                  type="button"
                  class="mt-1 w-full rounded-full px-4 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-white/40 transition-colors hover:text-white"
                  @click="enterQuietly"
                >
                  Enter without music
                </button>
              </div>

              <p v-if="gateError" class="mt-4 text-[11px] leading-5 text-clay" role="alert">{{ gateError }}</p>

              <a
                :href="FULL_SONG_URL"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-5 inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.17em] text-white/30 transition-colors hover:text-lime"
              >
                Listen to the full song on YouTube
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </Transition>

      <Transition name="music-pop">
        <div
          v-if="!gateOpen"
          class="fixed bottom-4 left-4 z-40 max-w-[calc(100vw-2rem)] rounded-[1.35rem] border border-white/12 bg-[#0b0d09]/90 p-1.5 pr-2.5 shadow-[0_24px_70px_-22px_rgba(0,0,0,0.95)] backdrop-blur-2xl sm:bottom-5 sm:left-5"
        >
          <div class="flex items-center gap-2.5">
            <button
              type="button"
              class="relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-full bg-ink ring-1 ring-white/15"
              :aria-label="isPlaying ? 'Pause the birthday song' : 'Play the birthday song'"
              @click="togglePlayback"
            >
              <span class="vinyl-disc absolute inset-0" :class="{ 'is-spinning': isPlaying }" aria-hidden="true">
                <span class="absolute inset-[33%] rounded-full bg-lime" />
              </span>
              <span class="relative grid size-[1.1rem] place-items-center rounded-full bg-lime text-[7px] font-black text-ink" aria-hidden="true">HB</span>
            </button>

            <div class="min-w-0">
              <p class="truncate text-[11px] font-semibold leading-tight text-white">{{ SONG_TITLE }}</p>
              <p class="mt-0.5 truncate text-[9px] leading-tight text-white/40">
                {{ playerNotice || SONG_ARTISTS }}
              </p>
              <div class="mt-1.5 h-px w-full overflow-hidden rounded-full bg-white/12">
                <div class="h-full rounded-full bg-lime transition-[width] duration-500" :style="progressStyle" />
              </div>
            </div>

            <button
              type="button"
              class="grid size-8 shrink-0 place-items-center rounded-full border border-white/10 text-white/65 transition-colors hover:bg-white/10 hover:text-white"
              :aria-label="isPlaying ? 'Pause the birthday song' : 'Play the birthday song'"
              @click="togglePlayback"
            >
              <svg v-if="isPlaying" viewBox="0 0 20 20" class="size-3.5" fill="currentColor" aria-hidden="true">
                <rect x="5" y="4" width="3.5" height="12" rx="1" />
                <rect x="11.5" y="4" width="3.5" height="12" rx="1" />
              </svg>
              <svg v-else viewBox="0 0 20 20" class="size-3.5" fill="currentColor" aria-hidden="true">
                <path d="M6.8 4.6a1 1 0 0 1 1.5-.86l8.1 5.4a1 1 0 0 1 0 1.72l-8.1 5.4a1 1 0 0 1-1.5-.86V4.6Z" />
              </svg>
            </button>

            <a
              :href="FULL_SONG_URL"
              target="_blank"
              rel="noopener noreferrer"
              class="grid size-8 shrink-0 place-items-center rounded-full border border-white/10 text-white/45 transition-colors hover:bg-white/10 hover:text-lime"
              aria-label="Listen to the full song on YouTube"
              title="Full song on YouTube"
            >
              <svg viewBox="0 0 20 20" class="size-3.5" fill="none" aria-hidden="true">
                <path d="M8 5h7v7M15 5 6 14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.vinyl-disc {
  background: repeating-radial-gradient(circle at center, #20231b 0 1.5px, #0a0b09 1.5px 4px);
}

.vinyl-disc.is-spinning {
  animation: vinyl-spin 8s linear infinite;
}

@keyframes vinyl-spin {
  to {
    transform: rotate(360deg);
  }
}

.gate-vinyl {
  animation: vinyl-spin 22s linear infinite;
}

.gate-enter-active,
.gate-leave-active {
  transition: opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.gate-enter-from,
.gate-leave-to {
  opacity: 0;
}

.music-pop-enter-active,
.music-pop-leave-active {
  transition:
    opacity 0.35s ease,
    transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

.music-pop-enter-from,
.music-pop-leave-to {
  opacity: 0;
  transform: translateY(10px) scale(0.96);
}

@media (prefers-reduced-motion: reduce) {
  .vinyl-disc.is-spinning,
  .gate-vinyl {
    animation: none !important;
  }
}
</style>
