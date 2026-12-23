<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'

const props = defineProps<{
  active: 'Calendar' | 'Photos' | 'Clock' | 'Weather' | 'Notes' | 'Calculator' | 'Settings' | 'Messages' | 'Music' | null
  now: Date
}>()
const dark = defineModel<boolean>('dark', { required: true })

const shortDay = new Intl.DateTimeFormat('en-CA', { weekday: 'short' })
const fullDay = new Intl.DateTimeFormat('en-CA', { weekday: 'long', month: 'short', day: 'numeric' })
const clockFormat = new Intl.DateTimeFormat('en-CA', { hour: 'numeric', minute: '2-digit', second: '2-digit', timeZone: 'America/Toronto' })
const weekday = computed(() => (props.now.getDay() + 6) % 7)
const selectedDay = ref<number>()
const calendarDay = computed(() => selectedDay.value ?? weekday.value)
const week = computed(() => Array.from({ length: 7 }, (_, index) => {
  const day = new Date(props.now)
  day.setDate(day.getDate() - weekday.value + index)
  return day
}))
const events: Record<number, { time: string; title: string }[]> = {
  0: [{ time: '9:00 a.m.', title: 'Plan the week' }, { time: '4:00 p.m.', title: 'Sketch a side project' }],
  2: [{ time: '12:30 p.m.', title: 'Coffee and code' }],
  4: [{ time: '3:00 p.m.', title: 'Draft a blog post' }],
  5: [{ time: '10:00 a.m.', title: 'Walk by the lake' }],
}
const agenda = computed(() => events[calendarDay.value] ?? [])

const conversations = [
  { name: 'Andrea', messages: ['I’m heading out for coffee. Want one?', 'Yes please! The usual.', 'On it ☕'] },
  { name: 'Jack', messages: ['I finally beat your Breakout score.', 'Screenshot or it didn’t happen.'] },
  { name: 'Olivia', messages: ['Can we make pancakes this weekend?', 'Absolutely. Blueberries or chocolate chips?', 'Both, obviously.'] },
]
const thread = ref(0)
const replies = ref<string[][]>(conversations.map(() => []))
const draft = ref('')
function send() {
  const text = draft.value.trim()
  if (!text) return
  replies.value[thread.value]!.push(text)
  draft.value = ''
}

const photos = [
  { file: 'orbital-aurora.jpg', caption: 'Aurora from orbit', alt: 'An aurora glows along the curve of Earth', credit: 'NASA', source: 'https://images.nasa.gov/details/iss058e005282' },
  { file: 'apollo-11.jpg', caption: 'Apollo 11', alt: 'Buzz Aldrin stands on the Moon beside the lunar module', credit: 'NASA / Neil Armstrong', source: 'https://images.nasa.gov/details/as11-40-5903' },
  { file: 'blue-marble.jpg', caption: 'The Blue Marble', alt: 'Earth seen from Apollo 17, with Africa and Antarctica visible', credit: 'NASA / Apollo 17 crew', source: 'https://images.nasa.gov/details/as17-148-22727' },
  { file: 'curiosity.jpg', caption: 'A selfie on Mars', alt: 'The Curiosity rover beside the layered cliffs of Mont Mercou', credit: 'NASA / JPL-Caltech / MSSS', source: 'https://science.nasa.gov/photojournal/curiositys-selfie-at-mont-mercou/' },
]
const photoFolder = '/assets/phone-photos/'
const photoIndex = ref(0)
const photo = computed(() => photos[photoIndex.value]!)
const note = ref('• Pick up blueberries and maple syrup\n• Put spare batteries in the game controllers\n• Walk by the lake if the sun comes out')

const started = ref<number>()
const elapsed = ref(0)
const stopwatch = computed(() => {
  const total = Math.floor((elapsed.value + (started.value === undefined ? 0 : Math.max(0, props.now.getTime() - started.value))) / 1000)
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`
})
function toggleStopwatch() {
  if (started.value === undefined) started.value = Date.now()
  else {
    elapsed.value += Math.max(0, Date.now() - started.value)
    started.value = undefined
  }
}
function resetStopwatch() {
  started.value = undefined
  elapsed.value = 0
}

const operatorFns = {
  '+': (a: number, b: number) => a + b,
  '−': (a: number, b: number) => a - b,
  '×': (a: number, b: number) => a * b,
  '÷': (a: number, b: number) => a / b,
}
type Operator = keyof typeof operatorFns
type CalcKey = Operator | '=' | 'C' | '.' | `${number}`
const keys: CalcKey[] = ['C', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '0', '.', '=']
const display = ref('0')
const operation = ref<Operator>()
let operand = 0
let replaceDisplay = true

function isOperator(key: CalcKey): key is Operator {
  return Object.hasOwn(operatorFns, key)
}

function calculate(key: CalcKey) {
  if (key === 'C') {
    display.value = '0'
    operation.value = undefined
    replaceDisplay = true
  } else if (key === '=' || isOperator(key)) {
    if (operation.value && !replaceDisplay) {
      const result = operatorFns[operation.value](operand, Number(display.value))
      display.value = Number.isFinite(result) ? String(Number(result.toPrecision(10))) : 'Error'
    }
    if (display.value !== 'Error') {
      operand = Number(display.value)
      operation.value = key === '=' ? undefined : key
    } else operation.value = undefined
    replaceDisplay = true
  } else {
    if (replaceDisplay || display.value === '0') display.value = key === '.' ? '0.' : key
    else if (display.value.length < 12 && (key !== '.' || !display.value.includes('.'))) display.value += key
    replaceDisplay = false
  }
}

const forecast = [
  { label: 'Today', sky: 'Partly cloudy', high: 3, low: -2 },
  { label: 'Tomorrow', sky: 'Light snow', high: 1, low: -4 },
  { label: 'In two days', sky: 'Clear', high: 4, low: -1 },
]
const forecastDay = ref(0)
const weather = computed(() => forecast[forecastDay.value]!)

const tracks = [
  { name: 'First Light', notes: [261.63, 329.63, 392, 523.25, 392, 329.63, 293.66, 261.63] },
  { name: 'After Hours', notes: [220, 261.63, 329.63, 293.66, 261.63, 196, 220, 164.81] },
]
const playingTrack = ref<string>()
const audioError = ref(false)
let audio: AudioContext | undefined
let previewTimer: number | undefined

function stopPreview() {
  window.clearTimeout(previewTimer)
  playingTrack.value = undefined
  const previous = audio
  audio = undefined
  if (previous) void previous.close().catch(error => console.warn('Could not close the demo audio.', error))
}

async function preview(track: typeof tracks[number]) {
  const wasPlaying = playingTrack.value === track.name
  stopPreview()
  audioError.value = false
  if (wasPlaying) return

  let context: AudioContext | undefined
  try {
    context = new AudioContext()
    audio = context
    playingTrack.value = track.name
    await context.resume()
    if (audio !== context) return
    const beat = 0.24
    const start = context.currentTime
    for (const [index, frequency] of track.notes.entries()) {
      const tone = context.createOscillator()
      const envelope = context.createGain()
      const at = start + index * beat
      tone.frequency.value = frequency
      envelope.gain.setValueAtTime(0, at)
      envelope.gain.linearRampToValueAtTime(0.1, at + 0.03)
      envelope.gain.linearRampToValueAtTime(0, at + beat)
      tone.connect(envelope).connect(context.destination)
      tone.start(at)
      tone.stop(at + beat)
    }
    previewTimer = window.setTimeout(stopPreview, track.notes.length * beat * 1000)
  } catch (error) {
    if (context && audio !== context) return
    console.warn('Could not play the demo audio.', error)
    stopPreview()
    audioError.value = true
  }
}

watch(() => props.active, () => stopPreview())
onBeforeUnmount(stopPreview)
</script>

<template>
  <div v-if="active" class="app-content" :key="active">
    <template v-if="active === 'Calendar'">
      <p class="eyebrow">This week</p>
      <div class="week">
        <button v-for="(day, index) in week" :key="index" type="button" :aria-label="fullDay.format(day)" :aria-pressed="calendarDay === index" @click="selectedDay = index">
          <span>{{ shortDay.format(day).slice(0, 2) }}</span>
          <strong>{{ day.getDate() }}</strong>
        </button>
      </div>
      <h3>{{ fullDay.format(week[calendarDay]!) }}</h3>
      <ul v-if="agenda.length" class="cards">
        <li v-for="event in agenda" :key="event.title" class="card">
          <small>{{ event.time }}</small><strong>{{ event.title }}</strong>
        </li>
      </ul>
      <p v-else class="card">No events scheduled.</p>
    </template>

    <template v-else-if="active === 'Messages'">
      <div class="actions">
        <button v-for="(chat, index) in conversations" :key="chat.name" type="button" :aria-pressed="thread === index" @click="thread = index; draft = ''">{{ chat.name }}</button>
      </div>
      <ul class="cards bubbles" aria-label="Conversation" aria-live="polite">
        <li v-for="(message, index) in conversations[thread]!.messages" :key="message" :class="{ outgoing: index % 2 }">{{ message }}</li>
        <li v-for="(message, index) in replies[thread]" :key="index" class="outgoing">{{ message }}</li>
      </ul>
      <form class="actions compose" @submit.prevent="send">
        <input v-model="draft" aria-label="Reply" placeholder="Text message" maxlength="180" />
        <button type="submit" :disabled="!draft.trim()">Add</button>
      </form>
      <p class="eyebrow">Replies stay on this page.</p>
    </template>

    <template v-else-if="active === 'Photos'">
      <figure class="photo">
        <img :src="photoFolder + photo.file" :alt="photo.alt" />
        <figcaption>
          <strong aria-live="polite">{{ photo.caption }}</strong>
          <a :href="photo.source" target="_blank" rel="noopener">{{ photo.credit }}</a>
        </figcaption>
      </figure>
      <div class="photo-strip" role="group" aria-label="Space album">
        <button v-for="(image, index) in photos" :key="image.file" type="button" :aria-label="image.caption" :aria-pressed="photoIndex === index" @click="photoIndex = index">
          <img :src="photoFolder + image.file" alt="" />
        </button>
      </div>
    </template>

    <template v-else-if="active === 'Notes'">
      <label class="note-title" for="hero-weekend-note">Weekend list</label>
      <textarea id="hero-weekend-note" v-model="note" rows="8" maxlength="1000" />
    </template>

    <template v-else-if="active === 'Clock'">
      <p class="eyebrow">World clock</p>
      <div class="card clock-card"><span>Toronto</span><time>{{ clockFormat.format(now) }}</time></div>
      <h3>Stopwatch</h3>
      <div class="card clock-card"><span class="stopwatch">{{ stopwatch }}</span></div>
      <div class="actions">
        <button type="button" @click="toggleStopwatch">{{ started === undefined ? 'Start' : 'Pause' }}</button>
        <button type="button" @click="resetStopwatch">Reset</button>
      </div>
    </template>

    <template v-else-if="active === 'Calculator'">
      <output class="calc-display">{{ display }}</output>
      <div class="calc-keys">
        <button v-for="key in keys" :key="key" type="button" :class="{ wide: key === 'C' || key === '0' }" :aria-pressed="isOperator(key) ? operation === key : undefined" @click="calculate(key)">{{ key }}</button>
      </div>
    </template>

    <template v-else-if="active === 'Weather'">
      <p class="eyebrow">Burlington, Ontario</p>
      <div class="card forecast" aria-live="polite">
        <span>{{ weather.label }} · {{ weather.sky }}</span>
        <strong>{{ weather.high }}&deg;</strong>
        <small>High {{ weather.high }}&deg; · Low {{ weather.low }}&deg; Celsius</small>
      </div>
      <div class="actions forecast-days">
        <button v-for="(day, index) in forecast" :key="day.label" type="button" :aria-pressed="forecastDay === index" @click="forecastDay = index">{{ day.label }}</button>
      </div>
    </template>

    <template v-else-if="active === 'Music'">
      <p class="eyebrow">Library · Synth sketches</p>
      <ul class="cards">
        <li v-for="track in tracks" :key="track.name" class="card track">
          <span>{{ track.name }}</span>
          <button type="button" :aria-label="`${playingTrack === track.name ? 'Stop' : 'Play'} ${track.name}`" @click="preview(track)">{{ playingTrack === track.name ? 'Stop' : 'Play' }}</button>
        </li>
      </ul>
      <p v-if="audioError" role="status">Audio preview is unavailable in this browser.</p>
    </template>

    <template v-else-if="active === 'Settings'">
      <p class="eyebrow">Appearance</p>
      <label class="card setting">Dark mode <input v-model="dark" type="checkbox" /></label>
      <h3>About</h3>
      <p class="card">Chats and calendar events are fictional, and weather is illustrative. Only your Breakout high score is saved.</p>
    </template>
  </div>
</template>

<style scoped>
.app-content {
  position: absolute;
  inset: 67px 0 36px;
  overflow: auto;
  overscroll-behavior: contain;
  padding: 4px 12px 12px;
  color: var(--app-ink);
  font-size: 13px;
}
.app-content h3 { margin: 15px 0 8px; font-size: 14px; }
.eyebrow { display: block; margin: 0 0 11px; color: var(--app-muted); font-size: 11px; }
.cards { display: grid; gap: 7px; margin: 0 0 10px; padding: 0; list-style: none; }
.card { display: grid; gap: 4px; padding: 10px; border-radius: 12px; background: var(--app-card); }
.card small { color: var(--app-muted); }
.app-content button, .app-content input, .app-content textarea {
  color: inherit;
  background: var(--app-card);
  border: 1px solid var(--app-muted);
  border-radius: 10px;
  padding: 7px;
  font: inherit;
}
.app-content button { cursor: pointer; }
.app-content button:disabled { opacity: .55; cursor: default; }
.app-content button[aria-pressed="true"] { background: var(--app-ink); border-color: var(--app-ink); color: var(--app-bg); }
.actions { display: flex; gap: 6px; margin: 9px 0; }
.week { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 2px; }
.week button { display: grid; justify-items: center; padding: 5px 0; font-size: 10px; }
.bubbles { margin-top: 12px; }
.bubbles li { justify-self: start; max-width: 90%; border-radius: 12px 12px 12px 4px; background: var(--app-card); padding: 7px 9px; overflow-wrap: anywhere; }
.bubbles .outgoing { justify-self: end; background: #174b92; color: #fff; border-radius: 12px 12px 4px 12px; }
.compose input { flex: 1; min-width: 0; }
.photo { margin: 0; }
.photo > img { display: block; width: 100%; height: 82cqw; object-fit: contain; border-radius: 12px; background: var(--app-card); }
.photo figcaption { display: grid; gap: 2px; margin: 8px 0; }
.photo figcaption a { color: var(--app-accent); font-size: 11px; }
.photo-strip { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 5px; }
.photo-strip button { padding: 2px; border-radius: 8px; }
.photo-strip img { display: block; width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 5px; }
.note-title { display: block; font-size: 17px; font-weight: 700; margin-bottom: 7px; }
.app-content textarea { width: 100%; resize: vertical; }
.clock-card time, .stopwatch { font-size: 23px; font-variant-numeric: tabular-nums; }
.calc-display { display: block; padding: 10px 5px; font-size: clamp(18px, 11cqw, 28px); text-align: right; overflow-wrap: anywhere; }
.calc-keys { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 5px; }
.calc-keys button { min-height: 37px; font-size: 17px; }
.calc-keys .wide { grid-column: span 2; }
.calc-keys button:first-child { grid-column: span 3; }
.forecast strong { font-size: 40px; }
.forecast-days button { flex: 1; padding-inline: 3px; }
.track, .setting { display: flex; justify-content: space-between; align-items: center; }
.track button { color: var(--app-accent); }
.setting input { accent-color: var(--app-accent); }
</style>
