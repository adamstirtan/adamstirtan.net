<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import * as clayDeskScene from './clayDeskScene'

// A live clay diorama for the "What I'm into" section, sculpted in the
// browser with the claymation kit. The kit and three.js load from a pinned
// CDN only when the section is about to scroll into view, so they cost
// nothing on first paint and nothing at all for visitors who never reach it.
const STAGE_URL = 'https://cdn.jsdelivr.net/npm/claymation@1.4.0/skills/claymation/assets/stage/stage.js'

const root = ref<HTMLElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)
const live = ref(false)
const failed = ref(false)
const playing = ref(false)

let stage: { play: () => void; pause: () => void; dispose: () => void } | null = null
let observer: IntersectionObserver | null = null
let seen = false
let wanted = false
let loading = false

function apply() {
  if (!stage) return
  if (wanted && seen) stage.play()
  else stage.pause()
  playing.value = wanted
}

async function load() {
  if (loading || stage || !canvas.value) return
  loading = true
  try {
    const mod = await import(/* @vite-ignore */ STAGE_URL)
    stage = await mod.mountStage({
      scene: clayDeskScene,
      canvas: canvas.value,
      clear: true,
      pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
      maxPixels: 900_000,
      overrides: { lens: { vignette: 0, blur: 1.6 } },
    })
    live.value = true
    apply()
  } catch {
    failed.value = true
  } finally {
    loading = false
  }
}

function toggle() {
  wanted = !wanted
  apply()
}

onMounted(() => {
  wanted = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  playing.value = wanted
  if (!root.value) return
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        seen = entry.isIntersecting
        if (seen) void load()
      }
      apply()
    },
    { rootMargin: '240px 0px' },
  )
  observer.observe(root.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  stage?.dispose()
  stage = null
})
</script>

<template>
  <div ref="root" class="clay-scene">
    <div
      class="clay-stage"
      role="img"
      aria-label="A clay diorama of a desk with an ultrawide monitor, a six-key control deck and a home-lab rack, with a small round clay figure beside it under a crescent moon."
    >
      <canvas v-if="!failed" ref="canvas" aria-hidden="true"></canvas>
      <button
        v-if="live"
        class="clay-toggle"
        type="button"
        :aria-label="playing ? 'Pause the clay animation' : 'Play the clay animation'"
        @click="toggle"
      >
        {{ playing ? '❚❚' : '▶' }}
      </button>
    </div>
    <p class="clay-credit">
      Clay, sculpted in your browser with
      <a href="https://github.com/fournarin/claymation">claymation</a>.
    </p>
  </div>
</template>

<style scoped>
.clay-scene { margin-top: 8px; }
.clay-stage {
  position: relative;
  height: 320px;
  border-radius: 18px;
  background:
    radial-gradient(ellipse at 50% 78%, rgba(138, 130, 205, 0.2), transparent 62%),
    radial-gradient(ellipse at 82% 12%, rgba(232, 184, 75, 0.14), transparent 46%);
  mask-image: radial-gradient(ellipse at 50% 50%, #000 72%, transparent 100%);
}
.clay-stage canvas { display: block; width: 100%; height: 100%; }
.clay-toggle {
  position: absolute;
  right: 10px;
  bottom: 10px;
  width: 38px;
  height: 38px;
  border: 1px solid var(--line);
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  color: var(--indigo);
  font-size: 12px;
  cursor: pointer;
  box-shadow: 0 3px 10px rgba(26, 34, 51, 0.12);
}
.clay-toggle:hover { background: #fff; }
.clay-credit { margin: 6px 0 0; color: var(--muted); font-size: 0.85rem; }
@media (max-width: 700px) {
  .clay-stage { height: 270px; }
}
</style>
