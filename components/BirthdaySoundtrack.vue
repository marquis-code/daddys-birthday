<script setup lang="ts">
const emit = defineEmits<{ celebrate: [] }>()

const VIDEO_ID = 'XS4ZTYn_2EY'
const FULL_SONG_URL = 'https://www.youtube.com/watch?v=XS4ZTYn_2EY'
const SONG_TITLE = 'Happy Birthday'
const SONG_ARTISTS = 'Simi · Adekunle Gold · Deja'

type YouTubePlayer = {
  playVideo: () => void
  pauseVideo: () => void
  seekTo: (seconds: number, allowSeekAhead: boolean) => void
  mute: () => void
  unMute: () => void
  isMuted: () => boolean
  setVolume: (volume: number) => void
  getPlayerState: () => number
  getCurrentTime: () => number
  getDuration: () => number
  destroy: () => void
}

type YouTubeApi = {
  Player: new (element: string | HTMLElement, options: Record<string, unknown>) => YouTubePlayer
}

type YouTubeWindow = Window & {
  YT?: YouTubeApi
  onYouTubeIframeAPIReady?: () => void
}

const youtubeHost = ref<HTMLDivElement | null>(null)
const gateRef = ref<HTMLElement | null>(null)
const enterButton = ref<HTMLButtonElement | null>(null)
const gateOpen = ref(true)
const player = shallowRef<YouTubePlayer | null>(null)
const playerReady = ref(false)
const isPlaying = ref(false)
const isEnded = ref(false)
const isStarting = ref(false)
const progress = ref(0)
const currentTime = ref(0)
const duration = ref(0)
const gateError = ref('')
const playerNotice = ref('')

let previousOverflow = ''
let closeTimer: ReturnType<typeof setTimeout> | undefined
let progressTimer: ReturnType<typeof setInterval> | undefined
let setupStarted = false
let setupPromise: Promise<boolean> | null = null
let resolveReady: ((ready: boolean) => void) | null = null
let pendingEntry = false
let apiPromise: Promise<YouTubeApi> | null = null

const progressStyle = computed(() => ({ width: `${progress.value}%` }))
const playLabel = computed(() => {
  if (isPlaying.value) return 'Pause the birthday song'
  if (isEnded.value) return 'Replay the birthday song'
  return 'Play the birthday song'
})

function loadYouTubeApi(): Promise<YouTubeApi> {
  if (apiPromise) return apiPromise

  apiPromise = new Promise<YouTubeApi>((resolve, reject) => {
    const win = window as YouTubeWindow
    if (win.YT?.Player) {
      resolve(win.YT)
      return
    }

    const previousCallback = win.onYouTubeIframeAPIReady
    win.onYouTubeIframeAPIReady = () => {
      previousCallback?.()
      if (win.YT?.Player) resolve(win.YT)
      else reject(new Error('YouTube API loaded without a player constructor'))
    }

    let script = document.querySelector<HTMLScriptElement>('script[data-birthday-yt-api]')
    if (!script) {
      script = document.createElement('script')
      script.src = 'https://www.youtube.com/iframe_api'
      script.async = true
      script.dataset.birthdayYtApi = 'true'
      script.addEventListener('error', () => {
        apiPromise = null
        reject(new Error('Could not load the YouTube player API'))
      }, { once: true })
      document.head.appendChild(script)
    }
  })

  return apiPromise
}

function startProgressLoop() {
  if (progressTimer) clearInterval(progressTimer)

  progressTimer = setInterval(() => {
    const yt = player.value
    if (!yt || !playerReady.value) return

    try {
      const total = yt.getDuration()
      const current = yt.getCurrentTime()
      if (Number.isFinite(total) && total > 0) duration.value = total
      if (Number.isFinite(current) && current >= 0) currentTime.value = current
      progress.value = duration.value > 0
        ? Math.min(100, (currentTime.value / duration.value) * 100)
        : 0
    } catch {
      // The iframe can briefly be unavailable while it initialises.
    }
  }, 500)
}

function setupPlayer(): Promise<boolean> {
  if (setupPromise) return setupPromise

  setupStarted = true
  setupPromise = new Promise<boolean>((resolve) => {
    resolveReady = resolve
  })

  loadYouTubeApi()
    .then(async (YT) => {
      await nextTick()
      if (!youtubeHost.value) {
        resolveReady?.(false)
        return
      }

      const readyTimeout = setTimeout(() => resolveReady?.(false), 12000)

      player.value = new YT.Player(youtubeHost.value, {
        videoId: VIDEO_ID,
        width: 240,
        height: 135,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          playsinline: 1,
          rel: 0,
          modestbranding: 1,
          origin: window.location.origin
        },
        events: {
          onReady: (event: { target: YouTubePlayer }) => {
            clearTimeout(readyTimeout)
            playerReady.value = true
            event.target.setVolume(55)
            event.target.unMute()
            startProgressLoop()
            resolveReady?.(true)
            resolveReady = null
          },
          onStateChange: (event: { data: number }) => {
            if (event.data === 1 || event.data === 3) {
              isPlaying.value = true
              if (event.data === 1) isEnded.value = false
              playerNotice.value = ''
              if (gateOpen.value && pendingEntry) {
                pendingEntry = false
                closeGate(true)
              }
            } else if (event.data === 2) {
              isPlaying.value = false
            } else if (event.data === 0) {
              isPlaying.value = false
              isEnded.value = true
              progress.value = 100
              currentTime.value = duration.value
            }
          },
          onError: () => {
            playerNotice.value = 'The full song could not play here. Open it on YouTube instead.'
            gateError.value = 'The music player hit a snag. Try again, or enter quietly and use the YouTube link.'
            resolveReady?.(false)
            resolveReady = null
          }
        }
      })
    })
    .catch(() => {
      gateError.value = 'The music player could not load. You can still come in and open the song on YouTube.'
      playerNotice.value = 'Player unavailable — open the full song on YouTube.'
      resolveReady?.(false)
      resolveReady = null
    })

  return setupPromise
}

function ensurePlayerReady(): Promise<boolean> {
  if (playerReady.value) return Promise.resolve(true)
  if (!setupStarted) setupPlayer()
  if (!setupPromise) return Promise.resolve(false)

  return Promise.race([
    setupPromise,
    new Promise<boolean>((resolve) => setTimeout(() => resolve(false), 15000))
  ])
}

function wait(milliseconds: number) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds))
}

async function startPlayback(): Promise<boolean> {
  const yt = player.value
  if (!yt) return false

  try {
    if (isEnded.value) {
      yt.seekTo(0, true)
      isEnded.value = false
    }
    yt.unMute()
    yt.setVolume(55)
    yt.playVideo()
  } catch {
    return false
  }

  for (let attempt = 0; attempt < 10; attempt += 1) {
    await wait(300)
    try {
      const state = yt.getPlayerState()
      if (state === 1 || state === 3) return true
      if (state === 2) return false
    } catch {
      // Keep trying while the player warms up.
    }
  }

  return false
}

async function enterWithMusic() {
  if (isStarting.value) return

  isStarting.value = true
  pendingEntry = true
  gateError.value = ''
  playerNotice.value = ''

  const ready = await ensurePlayerReady()
  if (!ready) {
    isStarting.value = false
    pendingEntry = false
    return
  }

  const started = await startPlayback()
  isStarting.value = false

  if (started) {
    pendingEntry = false
    closeGate(true)
  } else {
    gateError.value = 'Playback was blocked or is still buffering. Tap again, or open the full song on YouTube.'
  }
}

function enterQuietly() {
  pendingEntry = false
  if (playerReady.value) player.value?.pauseVideo()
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
  if (!playerReady.value) {
    const ready = await ensurePlayerReady()
    if (!ready) {
      playerNotice.value = 'The player is not ready — open the full song on YouTube.'
      return
    }
  }

  if (isPlaying.value) {
    player.value?.pauseVideo()
    return
  }

  const started = await startPlayback()
  if (!started) {
    playerNotice.value = 'Tap play once more, or open the song on YouTube.'
  }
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

  // The YouTube iframe is intentionally created only when the visitor asks for
  // music. That keeps the initial page load fast and avoids blocking content.
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  if (closeTimer) clearTimeout(closeTimer)
  if (progressTimer) clearInterval(progressTimer)
  try {
    player.value?.destroy()
  } catch {
    // The iframe may already have been removed by the browser.
  }
  if (gateOpen.value) {
    document.body.style.overflow = previousOverflow
    setPageInert(false)
  }
})
</script>

<template>
  <div>
    <div class="youtube-audio-host" aria-hidden="true">
      <div ref="youtubeHost" />
    </div>

    <Teleport to="body">
      <Transition name="gate">
        <div
          v-if="gateOpen"
          id="sound-gate"
          ref="gateRef"
          class="fixed inset-0 z-[95] overflow-y-auto bg-paper"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sound-gate-title"
          aria-describedby="sound-gate-description"
        >
          <div class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <div class="hero-glow absolute inset-0 opacity-80" />
            <div class="dot-grid absolute inset-0 opacity-40" />
            <div class="absolute left-1/2 top-1/2 size-[52rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/[0.06]" />
            <div class="absolute left-1/2 top-1/2 size-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-royal/[0.12]" />
          </div>

          <div class="relative flex min-h-full items-center justify-center px-5 py-8 sm:px-6 sm:py-12">
            <div class="w-full max-w-[32rem] text-center">
              <div class="relative mx-auto grid size-[7.5rem] place-items-center sm:size-[9.5rem]">
                <div class="gate-vinyl absolute inset-0 rounded-full bg-[repeating-radial-gradient(circle_at_center,#14244b_0_2px,#081229_2px_5px)] shadow-[0_26px_60px_-25px_rgba(11,23,54,0.35)] ring-1 ring-ink/20">
                  <div class="absolute inset-[34%] grid place-items-center rounded-full bg-royal text-white shadow-[0_0_30px_rgba(36,83,255,0.22)]">
                    <CrownIcon class="w-7 text-white sm:w-8" />
                  </div>
                  <span class="absolute inset-0 rounded-full border border-white/[0.12]" />
                </div>
                <span class="absolute -right-1 -top-2 text-2xl text-royal" aria-hidden="true">✦</span>
                <span class="absolute -bottom-3 -left-1 text-lg text-clay" aria-hidden="true">✦</span>
              </div>

              <p class="eyebrow mt-7">
                <span class="size-1.5 animate-pulse rounded-full bg-royal" aria-hidden="true" />
                A birthday surprise
              </p>

              <h2 id="sound-gate-title" class="display mt-5 text-[clamp(2.8rem,8vw,4.7rem)] leading-[0.9] text-ink">
                Sound on,<br>
                <span class="serif text-royal">party starts.</span>
              </h2>

              <p id="sound-gate-description" class="mx-auto mt-5 max-w-sm text-[13px] leading-6 text-ink/55 sm:text-sm sm:leading-7">
                The full official track for the birthday king. Browsers need one tap before the music can play.
              </p>

              <div class="mx-auto mt-7 rounded-[1.6rem] border border-ink/10 bg-white/85 p-2 shadow-[0_28px_70px_-45px_rgba(11,23,54,0.4)] backdrop-blur-md sm:max-w-md">
                <div class="flex items-center gap-3 px-3 py-3 text-left">
                  <span class="grid size-9 shrink-0 place-items-center rounded-full bg-royal/10 text-royal" aria-hidden="true">
                    <CrownIcon class="w-5" />
                  </span>
                  <div class="min-w-0 flex-1">
                    <p class="truncate text-[12px] font-semibold text-ink">{{ SONG_TITLE }}</p>
                    <p class="truncate text-[10px] text-ink/50">{{ SONG_ARTISTS }}</p>
                  </div>
                  <span class="rounded-full border border-ink/10 px-2.5 py-1 text-[7px] font-bold uppercase tracking-[0.14em] text-ink/40 sm:text-[8px]">
                    Full track
                  </span>
                </div>

                <button ref="enterButton" type="button" class="btn btn-royal w-full" :disabled="isStarting" @click="enterWithMusic">
                  <svg v-if="!isStarting" viewBox="0 0 20 20" class="size-4" fill="currentColor" aria-hidden="true">
                    <path d="M6.8 4.6a1 1 0 0 1 1.5-.86l8.1 5.4a1 1 0 0 1 0 1.72l-8.1 5.4a1 1 0 0 1-1.5-.86V4.6Z" />
                  </svg>
                  <span v-else class="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" aria-hidden="true" />
                  {{ isStarting ? 'Starting the full song…' : 'Play the full song & enter' }}
                </button>

                <button
                  type="button"
                  class="mt-1 w-full rounded-full px-4 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-ink/45 transition-colors hover:text-ink"
                  @click="enterQuietly"
                >
                  Enter without music
                </button>
              </div>

              <p v-if="gateError" class="mt-4 text-[11px] leading-5 text-[#b42318]" role="alert">{{ gateError }}</p>

              <a
                :href="FULL_SONG_URL"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-5 inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.17em] text-ink/40 transition-colors hover:text-royal"
              >
                Open the full song on YouTube
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </Transition>

      <Transition name="music-pop">
        <div
          v-if="!gateOpen"
          class="fixed bottom-4 left-4 z-40 max-w-[calc(100vw-2rem)] rounded-[1.35rem] border border-ink/10 bg-white/90 p-1.5 pr-2.5 shadow-[0_24px_70px_-35px_rgba(11,23,54,0.35)] backdrop-blur-2xl sm:bottom-5 sm:left-5"
        >
          <div class="flex items-center gap-2.5">
            <button
              type="button"
              class="relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-full bg-ink ring-1 ring-ink/15"
              :aria-label="playLabel"
              @click="togglePlayback"
            >
              <span class="vinyl-disc absolute inset-0" :class="{ 'is-spinning': isPlaying }" aria-hidden="true">
                <span class="absolute inset-[33%] rounded-full bg-royal" />
              </span>
              <span class="relative grid size-[1.1rem] place-items-center rounded-full bg-royal text-[7px] font-black text-white" aria-hidden="true">HB</span>
            </button>

            <div class="min-w-0">
              <p class="truncate text-[11px] font-semibold leading-tight text-ink">{{ SONG_TITLE }}</p>
              <p class="mt-0.5 truncate text-[9px] leading-tight text-ink/45">
                {{ playerNotice || SONG_ARTISTS }}
              </p>
              <div
                class="mt-1.5 h-0.5 w-full overflow-hidden rounded-full bg-ink/10"
                role="progressbar"
                aria-label="Happy Birthday song progress"
                :aria-valuemin="0"
                :aria-valuemax="Math.round(duration)"
                :aria-valuenow="Math.round(currentTime)"
              >
                <div class="h-full rounded-full bg-royal transition-[width] duration-500" :style="progressStyle" />
              </div>
            </div>

            <button
              type="button"
              class="grid size-8 shrink-0 place-items-center rounded-full border border-ink/10 text-ink/60 transition-colors hover:bg-ink/[0.06] hover:text-ink"
              :aria-label="playLabel"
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
              class="grid size-8 shrink-0 place-items-center rounded-full border border-ink/10 text-ink/50 transition-colors hover:bg-ink/[0.06] hover:text-royal"
              aria-label="Open the full song on YouTube"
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
.youtube-audio-host {
  position: fixed;
  left: -10000px;
  top: 0;
  width: 240px;
  height: 135px;
  overflow: hidden;
  opacity: 0;
  pointer-events: none;
}

.youtube-audio-host > div {
  width: 100%;
  height: 100%;
}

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
