<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'

const tracks = [
  { title: 'Neon Overpass', file: 'neon-overpass', color: '#ff7863' },
  { title: 'Violet Signal', file: 'violet-signal', color: '#c694ff' },
  { title: 'Last Exit', file: 'last-exit', color: '#65e2db' },
]
const audio = ref<HTMLAudioElement>()
const current = ref(0)
const track = computed(() => tracks[current.value]!)
const playing = ref(false)
const position = ref(0)
const duration = ref(0)
const error = ref(false)
let request = 0

function reportError(reason: unknown) {
  if (!error.value) console.warn('Could not play the synthwave track.', reason)
  error.value = true
}

function sync() {
  const player = audio.value
  if (!player) return
  playing.value = !player.paused && !player.ended
  position.value = player.currentTime
  duration.value = Number.isFinite(player.duration) ? player.duration : 0
}

async function play(index: number) {
  const player = audio.value
  if (!player) return

  const id = ++request
  current.value = index
  error.value = false
  const source = `/assets/phone-music/${track.value.file}.m4a`
  if (player.getAttribute('src') !== source || player.error) {
    position.value = duration.value = 0
    player.src = source
  }
  try {
    await player.play()
  } catch (reason) {
    if (id === request) reportError(reason)
  }
}

function toggle() {
  if (audio.value && !audio.value.paused && !audio.value.ended) {
    request++
    audio.value.pause()
  } else void play(current.value)
}

function skip(by: number) {
  void play((current.value + by + tracks.length) % tracks.length)
}

function ended() {
  sync()
  if (current.value < tracks.length - 1) skip(1)
}

function seek(event: Event) {
  if (!audio.value || !duration.value || !(event.target instanceof HTMLInputElement)) return
  audio.value.currentTime = event.target.valueAsNumber
  sync()
}

function timestamp(value: number) {
  const seconds = Math.floor(value)
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

onBeforeUnmount(() => {
  request++
  audio.value?.pause()
})
</script>

<template>
  <div class="music-player">
    <audio ref="audio" preload="none" @play="sync" @pause="sync" @timeupdate="sync" @loadedmetadata="sync" @ended="ended" @error="reportError(audio?.error)" />
    <div class="sleeve" :style="{ '--sleeve-color': track.color }">
      <span class="sun" aria-hidden="true"></span>
      <span class="album">Night Drive</span>
      <small>Original synthwave</small>
    </div>

    <div class="now-playing">
      <strong aria-live="polite">{{ track.title }}</strong>
      <input aria-label="Playback position" :aria-valuetext="timestamp(position)" type="range" min="0" :max="duration || 1" :value="position" step="any" :disabled="!duration" @input="seek" />
      <div class="timestamps"><span>{{ timestamp(position) }}</span><span>{{ duration ? timestamp(duration) : '–:–' }}</span></div>
      <div class="transport">
        <button type="button" aria-label="Previous track" @click="skip(-1)">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h2v14H5zm14 0v14L8 12z" /></svg>
        </button>
        <button class="play" type="button" :aria-label="playing ? 'Pause' : 'Play'" @click="toggle">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="playing ? 'M6 5h4v14H6zm8 0h4v14h-4z' : 'M8 4v16l13-8z'" /></svg>
        </button>
        <button type="button" aria-label="Next track" @click="skip(1)">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5v14l11-7zm12 0h2v14h-2z" /></svg>
        </button>
      </div>
      <p v-if="error" class="playback-error" role="status">Couldn’t play this track. Try again or choose another.</p>
    </div>

    <ol class="playlist" aria-label="Night Drive tracks">
      <li v-for="(item, index) in tracks" :key="item.file">
        <button type="button" :aria-current="current === index ? 'true' : undefined" @click="play(index)">
          <span class="track-number" aria-hidden="true">{{ index + 1 }}</span>
          {{ item.title }}
        </button>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.sleeve {
  position: relative;
  isolation: isolate;
  display: grid;
  align-content: end;
  min-height: clamp(90px, 49cqw, 140px);
  padding: 10px 12px;
  overflow: hidden;
  border-radius: 14px;
  color: #fff;
  background: linear-gradient(174deg, #24173d, #572050 62%, #170f2a 63%);
}
.sleeve::after {
  content: "";
  position: absolute;
  z-index: -1;
  inset: 63% -25% -4%;
  background: repeating-linear-gradient(0deg, transparent 0 8px, #f299fa28 9px 10px),
    repeating-linear-gradient(90deg, transparent 0 23px, #f299fa38 24px 25px);
  transform: perspective(85px) rotateX(42deg);
  transform-origin: top center;
}
.sun {
  position: absolute;
  z-index: -2;
  top: 10%;
  right: 12%;
  width: 34%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: linear-gradient(var(--sleeve-color), #ea389a);
  mask-image: linear-gradient(#000 53%, transparent 53% 58%, #000 58% 65%, transparent 65% 71%, #000 71% 77%, transparent 77% 84%, #000 84% 89%, transparent 89%);
}
.album { font-size: 22px; font-weight: 800; line-height: 1.15; }
.sleeve small { color: #f9d9ff; }
.now-playing { margin-top: 10px; }
.now-playing strong { font-size: 16px; }
.now-playing input {
  display: block;
  width: 100%;
  height: 16px;
  margin: 3px 0 0;
  padding: 0;
  accent-color: var(--app-accent);
}
.timestamps { display: flex; justify-content: space-between; color: var(--app-muted); font-size: 11px; font-variant-numeric: tabular-nums; }
.transport { display: flex; justify-content: center; align-items: center; gap: 14px; margin: 6px 0 10px; }
.transport button {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  color: var(--app-ink);
  background: var(--app-card);
  cursor: pointer;
}
.transport .play { width: 44px; height: 44px; color: #fff; background: #7939a0; }
.transport svg { width: 19px; fill: currentColor; }
.playlist { display: grid; gap: 3px; padding: 0; margin: 0; list-style: none; }
.playlist button {
  display: flex;
  gap: 8px;
  align-items: center;
  width: 100%;
  border: 0;
  border-radius: 8px;
  padding: 7px 9px;
  color: inherit;
  background: var(--app-card);
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.playlist button[aria-current] { color: var(--app-accent); font-weight: 700; }
.track-number { font-variant-numeric: tabular-nums; }
.playback-error { margin-bottom: 8px; }
</style>
