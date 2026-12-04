<script setup lang="ts">
const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{ close: []; made: [] }>()

const modalRef = ref<HTMLElement | null>(null)
const closeButton = ref<HTMLButtonElement | null>(null)
const blown = ref(false)
let closeTimer: ReturnType<typeof setTimeout> | undefined
let lastActiveElement: HTMLElement | null = null
let previousOverflow = ''

function close() {
  emit('close')
}

function blowCandles() {
  if (blown.value) return
  blown.value = true
  emit('made')
  closeTimer = setTimeout(() => emit('close'), 2600)
}

function restoreBody() {
  document.body.style.overflow = previousOverflow
}

function focusableElements() {
  if (!modalRef.value) return []
  return Array.from(
    modalRef.value.querySelectorAll<HTMLElement>(
      'button:not([disabled]), a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
  )
}

function onKeydown(event: KeyboardEvent) {
  if (!props.open) return

  if (event.key === 'Escape') {
    event.preventDefault()
    close()
    return
  }

  if (event.key !== 'Tab') return
  const elements = focusableElements()
  if (!elements.length) return

  const first = elements[0]
  const last = elements[elements.length - 1]
  if (!first || !last) return

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

watch(
  () => props.open,
  async (isOpen) => {
    if (isOpen) {
      lastActiveElement = document.activeElement instanceof HTMLElement ? document.activeElement : null
      previousOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      blown.value = false
      if (closeTimer) clearTimeout(closeTimer)
      await nextTick()
      closeButton.value?.focus()
    } else {
      restoreBody()
      if (closeTimer) clearTimeout(closeTimer)
      lastActiveElement?.focus()
    }
  }
)

onMounted(() => {
  document.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
  if (closeTimer) clearTimeout(closeTimer)
  if (props.open) restoreBody()
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="open" class="fixed inset-0 z-[90] grid place-items-center overflow-y-auto p-4 sm:p-6">
        <div class="modal-backdrop absolute inset-0" @click="close" />

        <div
          ref="modalRef"
          role="dialog"
          aria-modal="true"
          aria-labelledby="wish-dialog-title"
          aria-describedby="wish-dialog-description"
          class="modal-card relative w-full max-w-[34rem] overflow-hidden rounded-[2rem] px-4 pb-7 pt-8 text-center sm:rounded-[2.5rem] sm:px-10 sm:pb-9 sm:pt-10"
        >
          <button
            ref="closeButton"
            type="button"
            class="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-full border border-ink/10 bg-ink/[0.035] text-ink/60 transition-colors hover:bg-ink/[0.07] hover:text-ink sm:right-5 sm:top-5"
            aria-label="Close the birthday wish dialog"
            @click="close"
          >
            <svg viewBox="0 0 24 24" class="size-5" fill="none" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            </svg>
          </button>

          <div class="wish-cake relative mx-auto w-[12.5rem] sm:w-[14.5rem]" :class="{ 'is-blown': blown }" aria-hidden="true">
            <div class="absolute inset-x-6 bottom-2 h-8 rounded-full bg-royal/20 blur-2xl" />
            <svg viewBox="0 0 280 210" class="relative w-full drop-shadow-[0_30px_40px_rgba(11,23,54,0.25)]" fill="none">
              <ellipse cx="140" cy="187" rx="94" ry="11" fill="#050604" fill-opacity="0.55" />
              <rect x="49" y="176" width="182" height="8" rx="4" fill="#315578" fill-opacity="0.28" />

              <rect x="62" y="132" width="156" height="48" rx="15" fill="#F4F0E5" />
              <rect x="62" y="132" width="156" height="16" rx="8" fill="#315578" />
              <path d="M74 146c7 11 12 11 19 0 7 11 12 11 19 0 7 11 12 11 19 0 7 11 12 11 19 0 7 11 12 11 19 0 7 11 12 11 19 0" stroke="#315578" stroke-width="8" stroke-linecap="round" />
              <circle cx="91" cy="163" r="3" fill="#D5C1A6" />
              <circle cx="123" cy="157" r="2.5" fill="#1E3349" />
              <circle cx="188" cy="164" r="3" fill="#D5C1A6" />
              <circle cx="204" cy="156" r="2.5" fill="#1E3349" />

              <rect x="84" y="98" width="112" height="38" rx="12" fill="#D5C1A6" />
              <rect x="84" y="98" width="112" height="13" rx="6.5" fill="#F4F0E5" />
              <path d="M94 110c5 8 9 8 14 0 5 8 9 8 14 0 5 8 9 8 14 0 5 8 9 8 14 0 5 8 9 8 14 0 5 8 9 8 14 0 5 8 9 8 14 0" stroke="#F4F0E5" stroke-width="6" stroke-linecap="round" />

              <rect x="106" y="70" width="8" height="30" rx="4" fill="#F4F0E5" />
              <path d="M106 74h8M106 82h8M106 90h8" stroke="#1E3349" stroke-width="3" />
              <rect x="136" y="64" width="8" height="36" rx="4" fill="#F4F0E5" />
              <path d="M136 69h8M136 77h8M136 85h8M136 93h8" stroke="#315578" stroke-width="3" />
              <rect x="166" y="72" width="8" height="28" rx="4" fill="#F4F0E5" />
              <path d="M166 76h8M166 84h8M166 92h8" stroke="#D5C1A6" stroke-width="3" />

              <g class="flame">
                <ellipse cx="110" cy="59" rx="7" ry="10" fill="#C7A15F" />
                <ellipse cx="110" cy="61" rx="3" ry="5" fill="#F3E4C8" />
              </g>
              <g class="flame" style="animation-delay: -0.25s">
                <ellipse cx="140" cy="53" rx="7" ry="10" fill="#C7A15F" />
                <ellipse cx="140" cy="55" rx="3" ry="5" fill="#F3E4C8" />
              </g>
              <g class="flame" style="animation-delay: -0.5s">
                <ellipse cx="170" cy="61" rx="7" ry="10" fill="#C7A15F" />
                <ellipse cx="170" cy="63" rx="3" ry="5" fill="#F3E4C8" />
              </g>

              <circle cx="45" cy="120" r="4" fill="#315578" fill-opacity="0.8" />
              <circle cx="235" cy="108" r="3" fill="#315578" fill-opacity="0.6" />
              <path d="M40 84v18M31 93h18" stroke="#315578" stroke-width="2" stroke-linecap="round" stroke-opacity="0.55" />
              <path d="M242 136v12M236 142h12" stroke="#F4F0E5" stroke-width="2" stroke-linecap="round" stroke-opacity="0.4" />
            </svg>
          </div>

          <p class="mt-1 text-[12px] font-bold uppercase tracking-[0.14em] text-royal">A birthday tradition</p>
          <h2 id="wish-dialog-title" class="display mt-3 text-[clamp(2.3rem,6vw,3.5rem)] leading-[0.95] text-ink">
            Make a wish,<br>
            <span class="serif text-royal">Daddy.</span>
          </h2>
          <p id="wish-dialog-description" class="mx-auto mt-4 max-w-sm text-[17px] leading-7 text-ink/60 sm:text-[17px] sm:leading-8">
            Close your eyes, think of something wonderful, and blow out the candles. We’ll bring the confetti.
          </p>

          <button
            type="button"
            class="btn btn-royal mt-6 w-full disabled:cursor-default disabled:opacity-70 sm:mt-7"
            :disabled="blown"
            @click="blowCandles"
          >
            {{ blown ? 'Wish sent with love' : 'Blow out the candles' }}
            <span aria-hidden="true">{{ blown ? '✦' : '✧' }}</span>
          </button>

          <p class="mt-4 min-h-5 text-[12px] font-medium uppercase tracking-[0.15em] text-ink/65" aria-live="polite">
            <span v-if="blown">Happy birthday, Daddy. We love you! ✨</span>
            <span v-else>No wish is too big for you.</span>
          </p>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
