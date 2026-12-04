<script setup lang="ts">
interface ConfettiPiece {
  id: number
  style: Record<string, string>
}

const pieces = ref<ConfettiPiece[]>([])
let cleanupTimer: ReturnType<typeof setTimeout> | undefined
let nextId = 0

const colors = ['#D8FF53', '#F4F0E5', '#3154F5', '#F2A78F', '#A8D62B', '#FFFFFF']

function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min
}

function fire() {
  if (typeof window === 'undefined') return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  if (cleanupTimer) clearTimeout(cleanupTimer)
  pieces.value = Array.from({ length: 96 }, () => {
    const width = randomBetween(6, 13)
    const height = randomBetween(8, 21)
    const round = Math.random() > 0.55
    const color = colors[Math.floor(Math.random() * colors.length)] ?? '#D8FF53'

    return {
      id: nextId++,
      style: {
        left: `${randomBetween(-2, 102)}vw`,
        width: `${width}px`,
        height: `${round ? width : height}px`,
        backgroundColor: color,
        borderRadius: round ? '999px' : `${randomBetween(0, 3)}px`,
        opacity: `${randomBetween(0.65, 1)}`,
        '--drift': `${randomBetween(-170, 170)}px`,
        '--spin': `${randomBetween(320, 1140)}deg`,
        '--duration': `${randomBetween(2.8, 5.1)}s`,
        '--delay': `${randomBetween(0, 0.65)}s`
      }
    }
  })

  cleanupTimer = setTimeout(() => {
    pieces.value = []
  }, 5600)
}

defineExpose({ fire })

onBeforeUnmount(() => {
  if (cleanupTimer) clearTimeout(cleanupTimer)
})
</script>

<template>
  <div class="pointer-events-none fixed inset-0 z-[120] overflow-hidden" aria-hidden="true">
    <span v-for="piece in pieces" :key="piece.id" class="confetti-piece" :style="piece.style" />
  </div>
</template>
