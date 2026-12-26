<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import HeroPhoneApps from './HeroPhoneApps.vue'
import HeroPhoneGame from './HeroPhoneGame.vue'

const apps = [
  { name: 'Calendar', color: '#f5f5fa', ink: '#bb2638', path: 'M3 9h18M7 3v4m10-4v4M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm3 8h2m4 0h2m-8 4h2' },
  { name: 'Photos', color: '#fff', ink: '#9141bf', path: 'M12 7c-4-8-10 0-4 3-8-1-6 9 1 6-2 7 7 8 7 0 7 3 9-7 1-6 6-3 0-11-4-3Zm0 3v4m-2-2h4' },
  { name: 'Clock', color: '#20232c', path: 'M12 6v6l4 2m5-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z' },
  { name: 'Weather', color: '#1663c3', path: 'M10 8a4 4 0 1 1 6-5m-4 1V2M5 6 3 5m4 13a4 4 0 0 1 0-8 5 5 0 0 1 9 1 3.5 3.5 0 1 1 2 7Z' },
  { name: 'Notes', color: '#f5c943', ink: '#282015', path: 'M5 3h14v18H5zM8 8h8m-8 4h8m-8 4h5' },
  { name: 'Calculator', color: '#393b44', path: 'M6 3h12v18H6zM9 7h6m-6 5h1m4 0h1m-6 4h1m4 0h1' },
  { name: 'Breakout', color: '#6639b8', path: 'M3 4h4v3H3zm7 0h4v3h-4zm7 0h4v3h-4zM8 20h8m-4-7h.01' },
  { name: 'Settings', color: '#555c6c', path: 'm10 3-.7 2.5-2 .9-2.4-1-2 3.4 1.8 1.8v2.8l-1.8 1.8 2 3.4 2.4-1 2 .9L10 21h4l.7-2.5 2-.9 2.4 1 2-3.4-1.8-1.8v-2.8l1.8-1.8-2-3.4-2.4 1-2-.9L14 3zm5 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z' },
  { name: 'Messages', color: '#157a37', path: 'M21 11a9 7 0 0 1-9 7 11 11 0 0 1-3-.4L4 20l1-4a6.5 6.5 0 0 1-2-5 9 7 0 0 1 18 0Z' },
  { name: 'Music', color: '#b92650', path: 'M9 18V5l11-2v13M9 18c0 3-6 4-6 1s6-4 6-1Zm11-2c0 3-6 4-6 1s6-4 6-1ZM9 9l11-2' },
] as const

type AppName = typeof apps[number]['name']

const phone = ref<HTMLElement | null>(null)
const launcher = ref<HTMLElement | null>(null)
const locked = ref(true)
const active = ref<AppName | null>(null)
const presentedApp = ref<AppName | null>(null)
const appOrigin = ref<Record<string, string>>()
const dark = ref(false)
const now = ref<Date>()
const timeFormat = new Intl.DateTimeFormat('en-CA', { hour: 'numeric', minute: '2-digit', hourCycle: 'h12' })
const dateFormat = new Intl.DateTimeFormat('en-CA', { weekday: 'long', month: 'long', day: 'numeric' })
const weekdayFormat = new Intl.DateTimeFormat('en-CA', { weekday: 'long' })
const time = computed(() => {
  if (!now.value) return
  const parts = timeFormat.formatToParts(now.value)
  return {
    display: parts.filter(part => part.type !== 'dayPeriod').map(part => part.value).join('').trim(),
    label: parts.map(part => part.value).join(''),
  }
})
const date = computed(() => now.value ? dateFormat.format(now.value) : '')
let timer: number
let drag: { id: number; x: number; y: number } | undefined

onMounted(() => {
  now.value = new Date()
  timer = window.setInterval(() => { now.value = new Date() }, 1000)
})
onBeforeUnmount(() => window.clearInterval(timer))

async function focus(selector: string) {
  await nextTick()
  phone.value?.querySelector<HTMLElement>(selector)?.focus({ preventScroll: true })
}

function unlock() {
  if (!locked.value) return
  locked.value = false
  void focus('[data-app]')
}

function lock() {
  active.value = null
  presentedApp.value = null
  locked.value = true
  void focus('.unlock')
}

function measureAppOrigin(app: AppName) {
  const screen = launcher.value
  const icon = screen?.querySelector<HTMLElement>(`[data-app="${app}"] .app-icon`)
  if (!screen || !icon) return

  const screenRect = screen.getBoundingClientRect()
  const iconRect = icon.getBoundingClientRect()
  appOrigin.value = {
    '--icon-x': `${iconRect.left - screenRect.left}px`,
    '--icon-y': `${iconRect.top - screenRect.top}px`,
    '--icon-scale-x': `${iconRect.width / screenRect.width}`,
    '--icon-scale-y': `${iconRect.height / screenRect.height}`,
    '--icon-bg': icon.style.backgroundColor,
  }
}

function open(app: AppName) {
  measureAppOrigin(app)
  active.value = presentedApp.value = app
  void focus('.app-title')
}

function home() {
  if (!active.value) return
  const previous = active.value
  measureAppOrigin(previous)
  active.value = null
  void focus(`[data-app="${previous}"]`)
}

function finishClose() {
  if (!active.value) presentedApp.value = null
}

function beginSwipe(event: PointerEvent) {
  if (drag || !event.isPrimary || event.button !== 0 || !(event.target instanceof Element)) return
  drag = { id: event.pointerId, x: event.clientX, y: event.clientY }
  event.target.setPointerCapture(event.pointerId)
}

function endSwipe(event: PointerEvent) {
  if (drag?.id !== event.pointerId) return
  const rise = drag.y - event.clientY
  const sideways = Math.abs(drag.x - event.clientX)
  drag = undefined
  if (event.type === 'pointerup' && rise >= 48 && rise > sideways) unlock()
}
</script>

<template>
  <section ref="phone" aria-label="Interactive demo phone" class="hero-profile" @keydown.esc="home">
    <div class="hero-portrait phone" :class="{ 'is-unlocked': !locked, 'is-app': active && active !== 'Breakout', 'is-dark': dark }">
      <img class="wallpaper" src="/adam-photo.png" alt="Adam Stirtan" width="516" height="1058" fetchpriority="high" draggable="false" />
      <div class="status">
        <time v-if="!locked && time" :aria-label="time.label">{{ time.display }}</time>
        <div class="status-icons" aria-hidden="true">
          <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round">
            <path d="M1 3.7a11 11 0 0 1 14 0M3.5 6.1a7 7 0 0 1 9 0M6 8.5a3.2 3.2 0 0 1 4 0" />
            <circle cx="8" cy="10.5" r=".9" fill="currentColor" stroke="none" />
          </svg>
          <svg width="20" height="12" viewBox="0 0 20 12">
            <rect x="1" y="2" width="15" height="8" rx="2" fill="none" stroke="currentColor" />
            <rect x="3" y="4" width="11" height="4" rx="1" fill="currentColor" />
            <path d="M18 4v4" stroke="currentColor" stroke-linecap="round" />
          </svg>
        </div>
      </div>

      <div v-if="locked" class="lock-screen" @pointerdown="beginSwipe" @pointerup="endSwipe" @pointercancel="endSwipe" @lostpointercapture="endSwipe">
        <svg class="lock-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M8 10V7a4 4 0 0 1 8 0v3" /><rect x="5" y="10" width="14" height="11" rx="3" />
        </svg>
        <span class="lock-date">{{ date }}</span>
        <time class="lock-time" :aria-label="time?.label">{{ time?.display }}</time>
        <button class="unlock" type="button" @click="unlock">
          <svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m2 8 6-6 6 6" /></svg>
          <span class="unlock-desktop">Unlock</span>
          <span class="unlock-compact">Tap to play</span>
          <small>Swipe up or tap</small>
        </button>
        <span class="home-bar" aria-hidden="true"></span>
      </div>

      <div v-else ref="launcher" class="launcher" :class="{ 'is-behind-game': active === 'Breakout' }" aria-label="Home screen" :inert="active !== null">
        <div class="widgets" aria-hidden="true">
          <div v-if="now" class="widget-date"><span>{{ weekdayFormat.format(now) }}</span><strong>{{ now.getDate() }}</strong><span>Today</span></div>
          <div class="widget-weather"><span>Burlington</span><strong>3&deg;</strong><span>Partly cloudy</span></div>
        </div>
        <div class="app-grid">
          <button v-for="app in apps" :key="app.name" type="button" :data-app="app.name" :class="{ docked: app.name === 'Messages' || app.name === 'Music' }" @click="open(app.name)">
            <span class="app-icon" :style="{ backgroundColor: app.color, color: 'ink' in app ? app.ink : undefined }">
              <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="app.path" /></svg>
            </span>
            {{ app.name }}
          </button>
        </div>
        <span class="home-bar" aria-hidden="true"></span>
      </div>

      <Transition name="app-zoom" @after-leave="finishClose">
        <div v-show="active !== null" class="app-window" :class="{ 'is-game': presentedApp === 'Breakout' }" :style="appOrigin" :inert="active === null">
          <div class="app-interior">
            <header v-if="presentedApp" class="app-header">
              <h2 class="app-title" tabindex="-1">{{ presentedApp }}</h2>
            </header>
            <div v-if="presentedApp === 'Breakout'" class="game-screen">
              <HeroPhoneGame />
            </div>
            <HeroPhoneApps v-if="now" :active="presentedApp === 'Breakout' ? null : presentedApp" :now="now" v-model:dark="dark" />
            <button v-if="presentedApp" type="button" class="go-home" aria-label="Back to phone home" @click="home">
              <span class="home-bar" aria-hidden="true"></span>
            </button>
          </div>
        </div>
      </Transition>
    </div>
    <button class="side-button" type="button" aria-label="Lock phone" title="Lock phone" :disabled="locked" @click="lock"></button>
  </section>
</template>

<style scoped>
.hero-profile { position: relative; }
.side-button {
  position: absolute;
  z-index: 1;
  top: 25%;
  left: calc(100% - 8px);
  width: 28px;
  height: 60px;
  border: 0;
  padding: 0;
  background: transparent;
  cursor: pointer;
}
.side-button::before {
  content: "";
  position: absolute;
  inset: 3px auto 3px 9px;
  width: 6px;
  border-radius: 0 4px 4px 0;
  background: linear-gradient(90deg, #24263a, #777d9a 75%, #44485f);
  box-shadow: 1px 1px 2px #10121a;
}
.side-button:enabled:hover::before { filter: brightness(1.3); }
.side-button:enabled:active::before { transform: translateX(-2px); }
.side-button:focus-visible { color: #fff; outline: 2px solid currentColor; border-radius: 4px; }
.side-button:disabled { cursor: default; pointer-events: none; }
.phone {
  container-type: inline-size;
  color: #fff;
  font: 500 14px/1.35 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --app-bg: #f2f2f7;
  --app-card: #fff;
  --app-ink: #1c1c23;
  --app-muted: #50505c;
  --app-accent: #1355ad;
}
.phone.is-dark {
  --app-bg: #181922;
  --app-card: #282a37;
  --app-ink: #fff;
  --app-muted: #c5c5d4;
  --app-accent: #a7cbff;
}
.phone::before { z-index: 4; }
.phone button { font-family: inherit; }
.phone :deep(:focus-visible) { outline: 2px solid currentColor; outline-offset: 2px; }
.wallpaper {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(1.25);
  transition: filter 0.4s ease, transform 0.4s ease;
  pointer-events: none;
}
.is-unlocked .wallpaper { filter: blur(18px) brightness(.48) saturate(1.3); transform: scale(1.38); }
.status {
  position: absolute;
  z-index: 3;
  inset: 5px 16px auto;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  pointer-events: none;
  transition: color 0.18s ease;
}
.is-app .status { color: var(--app-ink); }
.status-icons { display: flex; align-items: center; gap: 4px; margin-left: auto; }
.lock-screen, .launcher { position: absolute; inset: 0; }
.lock-screen {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 34px;
  background: linear-gradient(#10152ac7, transparent 39%, transparent 57%, #10152aea);
  touch-action: none;
  user-select: none;
}
.lock-icon { margin-bottom: 7px; }
.lock-date, .lock-time { color: rgb(255 255 255 / 88%); }
.lock-date { font-size: 14px; }
.lock-time { font-size: clamp(44px, 25cqw, 75px); font-weight: 650; line-height: 1; letter-spacing: -.045em; }
.unlock {
  position: absolute;
  bottom: 24px;
  display: grid;
  justify-items: center;
  gap: 2px;
  padding: 8px 23px;
  color: #fff;
  background: transparent;
  border: 0;
  border-radius: 28px;
  font-size: 14px;
  font-weight: 650;
  cursor: pointer;
}
.unlock small { color: #e2e4f4; font-size: 11px; font-weight: 500; }
.unlock-compact { display: none; }
@media (max-width: 640px) {
  .phone:not(.is-unlocked) { aspect-ratio: 2 / 1; border-radius: 26px; }
  .phone:not(.is-unlocked) .wallpaper { object-position: center 56%; }
  .lock-screen {
    background: linear-gradient(#10152a60, transparent 35%, #10152ac9);
    touch-action: pan-y;
  }
  .lock-screen > :is(.lock-icon, .lock-date, .lock-time, .home-bar),
  .unlock > :is(svg, small, .unlock-desktop) { display: none; }
  .unlock {
    bottom: 12px;
    min-height: 44px;
    align-items: center;
    background: #e8eaff;
    color: #202653;
  }
  .unlock-compact { display: inline; }
}
.home-bar { position: absolute; bottom: 7px; left: 34%; width: 32%; height: 4px; background: currentColor; border-radius: 999px; }
.launcher { display: flex; flex-direction: column; padding: 41px 9px 22px; transition: opacity 0.28s ease; }
.launcher[inert] { opacity: .45; }
.launcher.is-behind-game { opacity: 0; }
.widgets { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.widgets > div {
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 35cqw;
  padding: 8px 10px;
  border: 1px solid #ffffff45;
  border-radius: 19px;
  font-size: 11px;
  line-height: 1.25;
}
.widgets strong { font-size: clamp(22px, 13cqw, 36px); }
.widget-date { background: linear-gradient(160deg, #a52253, #422951); }
.widget-weather { background: linear-gradient(160deg, #1f63ad, #233969); }
.app-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  grid-template-rows: auto auto 1fr;
  flex: 1;
  gap: clamp(6px, 5cqw, 14px) 1px;
  margin-top: clamp(8px, 7cqw, 20px);
  align-items: start;
  position: relative;
  isolation: isolate;
}
.app-grid::after {
  content: "";
  position: absolute;
  inset: auto 0 0;
  height: clamp(62px, 30cqw, 82px);
  border-radius: 23px;
  background: #ffffff26;
  border: 1px solid #ffffff3d;
  z-index: -1;
}
.app-grid button {
  display: grid;
  justify-items: center;
  gap: 3px;
  padding: 3px 0;
  border: 0;
  border-radius: 10px;
  background: none;
  color: #fff;
  font-size: clamp(9px, 4.1cqw, 11px);
  text-shadow: 0 1px 3px #000;
  cursor: pointer;
}
.app-grid .docked { align-self: end; margin-bottom: 5px; }
.docked:nth-last-child(2) { grid-column: 2; }
.app-icon {
  display: grid;
  place-items: center;
  width: clamp(34px, 18cqw, 51px);
  aspect-ratio: 1;
  color: #fff;
  border-radius: 26%;
  box-shadow: inset 0 1px 0 #ffffff42, 0 3px 8px #0004;
}
.app-grid button:hover .app-icon { filter: brightness(1.15); }
.app-window, .app-interior { position: absolute; inset: 0; }
.app-window {
  z-index: 2;
  overflow: hidden;
  transform-origin: top left;
  color: var(--app-ink);
  background: var(--app-bg);
}
.app-window.is-game { color: #fff; background: transparent; }
.app-window[inert] { pointer-events: none; }
.app-header { position: absolute; inset: 32px 13px auto; }
.app-title { margin: 0; font-size: 23px; }
.game-screen { position: absolute; inset: 65px 0 36px; }
.go-home {
  position: absolute;
  inset: auto 0 0;
  width: 100%;
  height: 33px;
  padding: 0;
  border: 0;
  color: inherit;
  background: transparent;
  cursor: pointer;
}
.go-home:focus-visible { outline-offset: -3px; }
@media (prefers-reduced-motion: no-preference) {
  .app-zoom-enter-active:not(.app-zoom-enter-from) {
    transition: transform 0.42s cubic-bezier(.2, .75, .25, 1), border-radius 0.42s ease, background-color 0.32s ease, opacity 0.2s ease;
  }
  .app-zoom-leave-active {
    transition: transform 0.34s cubic-bezier(.45, 0, .25, 1), border-radius 0.34s ease, background-color 0.34s ease, opacity 0.12s ease 0.22s;
  }
  .app-window.app-zoom-enter-from, .app-window.app-zoom-leave-to {
    transform: translate(var(--icon-x), var(--icon-y)) scale(var(--icon-scale-x), var(--icon-scale-y));
    border-radius: 26%;
    background-color: var(--icon-bg);
    opacity: 0;
  }
  .app-zoom-enter-active:not(.app-zoom-enter-from) .app-interior { transition: opacity 0.22s ease 0.08s; }
  .app-zoom-leave-active .app-interior { transition: opacity 0.16s ease; }
  .app-zoom-enter-from .app-interior, .app-zoom-leave-to .app-interior { opacity: 0; }
}
.phone:not(.is-unlocked) .app-window { visibility: hidden; transition: none; }
@media (prefers-reduced-motion: reduce) {
  .wallpaper, .status, .launcher { transition: none; }
  .app-window[inert] { visibility: hidden; }
}
</style>
