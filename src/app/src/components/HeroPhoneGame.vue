<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const root = ref<HTMLElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)
const playing = ref(false)
const phase = ref<'idle'|'playing'|'board'|'claim'|'thanks'>('idle')
const showHint = ref(false)
const score = ref(0)
const multiplier = ref(1)
const email = ref('')
const sending = ref(false)
const error = ref('')
const board = ref<{name:string,score:number,you?:boolean}[]>([])
const paddleX = ref(0.5)

const FONT: Record<string, string[]> = {
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  I: ['01110', '00100', '00100', '00100', '00100', '00100', '01110'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
}
const LINES = ['ADAM', 'STIRTAN']
const COLORS = ['#a5b4fc', '#8a82cd', '#67e8f9', '#fbbf24', '#f472b6', '#34d399']

type Brick = { x: number; y: number; w: number; h: number; color: string; alive: boolean }
type PowerKind = 'guns' | 'big' | 'bomb'
type Drop = { x: number; y: number; kind: PowerKind }
type Bullet = { x: number; y: number }
type Particle = { x: number; y: number; vx: number; vy: number; life: number; color: string }
let bricks: Brick[] = []
let drops: Drop[] = []
let bullets: Bullet[] = []
let particles: Particle[] = []
let gunsUntil = 0
let bigUntil = 0
let nextShot = 0
let message = ''
let messageUntil = 0
let ball = { x: 0.5, y: 0.72, vx: 0.28, vy: -0.42, r: 0.018 }
let raf = 0
let last = 0
let width = 0
let height = 0

function buildBricks() {
  bricks = []
  LINES.forEach((line, row) => {
    const cols = line.length * 6 - 1
    const cell = Math.min(0.86 / cols, 0.052)
    const startX = (1 - cell * cols) / 2
    const startY = 0.16 + row * cell * 9
    ;[...line].forEach((ch, li) => {
      FONT[ch]!.forEach((bits, y) => {
        ;[...bits].forEach((bit, x) => {
          if (bit !== '1') return
          bricks.push({
            x: startX + (li * 6 + x) * cell,
            y: startY + y * cell * (width && height ? width / height : 0.55),
            w: cell * 0.86,
            h: cell * 0.86 * (width && height ? width / height : 0.55),
            color: COLORS[(li + y) % COLORS.length]!,
            alive: true,
          })
        })
      })
    })
  })
}

function resetBall() {
  ball = { x: paddleX.value, y: 0.9, vx: (Math.random() < 0.5 ? -1 : 1) * 0.24, vy: -0.44, r: 0.018 }
}

function burst(b: Brick) {
  for (let i = 0; i < 10; i++) {
    const angle = Math.random() * Math.PI * 2
    const speed = 0.05 + Math.random() * 0.16
    particles.push({
      x: b.x + b.w / 2, y: b.y + b.h / 2,
      vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 0.04,
      life: 0.45 + Math.random() * 0.3, color: b.color,
    })
  }
}
function destroyBrick(b: Brick, canDrop = true) {
  if (!b.alive) return
  b.alive = false
  score.value += 400 * multiplier.value
  burst(b)
  if (canDrop && Math.random() < 0.07) {
    const kinds: PowerKind[] = ['guns', 'big', 'bomb']
    drops.push({ x: b.x + b.w / 2, y: b.y + b.h / 2, kind: kinds[Math.floor(Math.random() * kinds.length)]! })
  }
}
function applyPower(kind: PowerKind, now: number) {
  multiplier.value = kind === 'bomb' ? 3 : 2
  if (kind === 'guns') { gunsUntil = now + 8000; nextShot = 0 }
  else if (kind === 'big') bigUntil = now + 10000
  else {
    const alive = bricks.filter(b => b.alive)
    const count = Math.ceil(alive.length * 0.2)
    for (let i = 0; i < count && alive.length; i++) {
      destroyBrick(alive.splice(Math.floor(Math.random() * alive.length), 1)[0]!, false)
    }
  }
}

function draw() {
  const ctx = canvas.value?.getContext('2d')
  if (!ctx || !width || !height) return
  ctx.clearRect(0, 0, width, height)
  for (const b of bricks) {
    if (!b.alive) continue
    ctx.fillStyle = b.color
    ctx.beginPath()
    ctx.roundRect(b.x * width, b.y * height, b.w * width, b.h * height, 2)
    ctx.fill()
  }
  for (const p of particles) {
    ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 2))
    ctx.fillStyle = p.color
    ctx.fillRect(p.x * width - 2, p.y * height - 2, 4, 4)
  }
  ctx.globalAlpha = 1
  ctx.fillStyle = '#fbbf24'
  for (const bullet of bullets) ctx.fillRect(bullet.x * width - 1.5, bullet.y * height - 6, 3, 10)
  for (const drop of drops) {
    const x = drop.x * width
    const y = drop.y * height
    ctx.fillStyle = drop.kind === 'guns' ? '#67e8f9' : drop.kind === 'big' ? '#f472b6' : '#fbbf24'
    ctx.beginPath()
    ctx.roundRect(x - 13, y - 9, 26, 18, 9)
    ctx.fill()
    ctx.fillStyle = '#171b3a'
    if (drop.kind === 'guns') {
      ctx.fillRect(x - 7, y - 5, 3, 10)
      ctx.fillRect(x + 4, y - 5, 3, 10)
    } else if (drop.kind === 'big') {
      ctx.beginPath(); ctx.arc(x, y, 5.5, 0, Math.PI * 2); ctx.fill()
    } else {
      ctx.beginPath()
      for (let i = 0; i < 8; i++) {
        const angle = i * Math.PI / 4
        ctx.moveTo(x, y)
        ctx.lineTo(x + Math.cos(angle) * 7, y + Math.sin(angle) * 7)
      }
      ctx.lineWidth = 2.5; ctx.strokeStyle = '#171b3a'; ctx.stroke()
    }
  }
  ctx.fillStyle = '#ffffff'
  ctx.beginPath()
  ctx.arc(ball.x * width, ball.y * height, ball.r * width, 0, Math.PI * 2)
  ctx.fill()
  if (message && performance.now() < messageUntil) {
    const size = Math.min(width * 0.16, 44)
    ctx.save()
    ctx.translate(width / 2, height * 0.52)
    ctx.rotate(-0.04)
    ctx.font = `italic 900 ${size}px "Arial Black", Arial, sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const gradient = ctx.createLinearGradient(0, -size / 2, 0, size / 2)
    gradient.addColorStop(0, '#ffffff')
    gradient.addColorStop(0.45, '#ffe763')
    gradient.addColorStop(0.55, '#ff65cb')
    gradient.addColorStop(1, '#63fff2')
    ctx.shadowColor = '#ff65cb'
    ctx.shadowOffsetX = 3
    ctx.shadowOffsetY = 3
    ctx.lineWidth = size / 7
    ctx.strokeStyle = '#171b3a'
    ctx.strokeText(message, 0, 0)
    ctx.fillStyle = gradient
    ctx.fillText(message, 0, 0)
    ctx.restore()
  }
}

function step(now: number) {
  if (!playing.value) return
  const dt = Math.min(0.032, last ? (now - last) / 1000 : 0.016)
  last = now
  ball.r = now < bigUntil ? 0.054 : 0.018
  if (now >= gunsUntil && now >= bigUntil && multiplier.value === 2) multiplier.value = 1
  ball.x += ball.vx * dt
  ball.y += ball.vy * dt
  if (ball.x < ball.r || ball.x > 1 - ball.r) {
    ball.x = Math.max(ball.r, Math.min(1 - ball.r, ball.x))
    ball.vx *= -1
  }
  if (ball.y < ball.r) {
    ball.y = ball.r
    ball.vy = Math.abs(ball.vy)
  }
  const paddleW = 0.24
  const paddleY = 0.955
  if (ball.vy > 0 && ball.y + ball.r >= paddleY && ball.y < paddleY + 0.03 && Math.abs(ball.x - paddleX.value) <= paddleW / 2 + ball.r) {
    const offset = (ball.x - paddleX.value) / (paddleW / 2)
    const speed = Math.min(0.72, Math.hypot(ball.vx, ball.vy) * 1.02)
    ball.vx = offset * speed * 0.75
    ball.vy = -Math.sqrt(Math.max(0.12, speed * speed - ball.vx * ball.vx))
    ball.y = paddleY - ball.r
  }
  if (ball.y > 1.05) { message = 'Try again!'; messageUntil = now + 1400; resetBall() }
  for (const b of bricks) {
    if (!b.alive) continue
    if (ball.x + ball.r > b.x && ball.x - ball.r < b.x + b.w && ball.y + ball.r > b.y && ball.y - ball.r < b.y + b.h) {
      destroyBrick(b)
      if (now < bigUntil) {
        // Big ball ploughs through blocks; only walls and paddle bounce it.
      } else {
        const overlapX = Math.min(ball.x + ball.r - b.x, b.x + b.w - (ball.x - ball.r))
        const overlapY = Math.min(ball.y + ball.r - b.y, b.y + b.h - (ball.y - ball.r))
        if (overlapX < overlapY) ball.vx *= -1
        else ball.vy *= -1
      }
      break
    }
  }
  if (now < gunsUntil && now >= nextShot) {
    nextShot = now + 220
    bullets.push({ x: paddleX.value - 0.1, y: 0.94 }, { x: paddleX.value + 0.1, y: 0.94 })
  }
  bullets = bullets.filter(bullet => {
    bullet.y -= 0.85 * dt
    if (bullet.y < 0) return false
    const hit = bricks.find(b => b.alive && bullet.x > b.x && bullet.x < b.x + b.w && bullet.y > b.y && bullet.y < b.y + b.h)
    if (hit) { destroyBrick(hit); return false }
    return true
  })
  drops = drops.filter(drop => {
    drop.y += 0.17 * dt
    if (drop.y > 1.02) return false
    if (drop.y >= paddleY - 0.015 && drop.y <= paddleY + 0.03 && Math.abs(drop.x - paddleX.value) <= paddleW / 2 + 0.03) {
      applyPower(drop.kind, now)
      return false
    }
    return true
  })
  particles = particles.filter(p => {
    p.life -= dt
    p.x += p.vx * dt
    p.y += p.vy * dt
    p.vy += 0.35 * dt
    return p.life > 0
  })
  if (bricks.every(b => !b.alive)) { finish(); return }
  draw()
  raf = requestAnimationFrame(step)
}

function finish() {
  playing.value = false
  phase.value = 'board'
  const you = Math.max(score.value, 1)
  const names = ['Player 1','Player 2','Player 3','Player 4','Player 5','Player 6','Player 7','Player 8','Player 9']
  const scores = [1.18,1.09,0.94,0.88,0.81,0.74,0.66,0.57,0.49].map(f => Math.round(you * f / 100) * 100)
  board.value = names.map((name,i)=>({name,score:scores[i]!}))
  board.value.splice(2,0,{name:'You',score:you,you:true})
  board.value = board.value.slice(0,5)
}
async function claim() {
  error.value=''; sending.value=true
  try {
    const r = await fetch('/api/leads',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:'Hero game player',business:'',email:email.value,phone:'',message:`Won a free consultation in the hero Breakout game. Score: ${score.value.toLocaleString()}. Source: adamstirtan.net hero game`,website:''})})
    if(!r.ok) throw new Error('That did not go through. Check your email and try again.')
    phase.value='thanks'
  } catch(e){ error.value = e instanceof Error ? e.message : 'That did not go through.' } finally { sending.value=false }
}
function start() {
  if (playing.value) return
  playing.value = true
  phase.value = 'playing'
  score.value = 0
  multiplier.value = 1
  buildBricks()
  resetBall()
  last = 0
  raf = requestAnimationFrame(step)
}

function move(event: PointerEvent) {
  if (!playing.value || !root.value) return
  const rect = root.value.getBoundingClientRect()
  paddleX.value = Math.max(0.12, Math.min(0.88, (event.clientX - rect.left) / rect.width))
}

function resize() {
  if (!root.value || !canvas.value) return
  const rect = root.value.getBoundingClientRect()
  const dpr = Math.min(2, window.devicePixelRatio || 1)
  width = rect.width
  height = rect.height
  canvas.value.width = Math.round(width * dpr)
  canvas.value.height = Math.round(height * dpr)
  canvas.value.getContext('2d')?.setTransform(dpr, 0, 0, dpr, 0, 0)
  if (playing.value) draw()
}

let observer: ResizeObserver | undefined
onMounted(() => {
  setTimeout(() => { showHint.value = true }, 2000)
  resize()
  observer = new ResizeObserver(resize)
  if (root.value) observer.observe(root.value)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  observer?.disconnect()
})
</script>

<template>
  <div ref="root" class="phone-game" :class="{ playing, blurred: phase !== 'idle' }" @pointermove="move" @pointerdown="move" @click="phase === 'idle' && start()">
    <canvas ref="canvas" aria-hidden="true" />
    <div v-if="phase === 'idle' && showHint" class="hint" role="status">
      <img class="hint-icon" src="/logo-icon.png" alt="" width="38" height="38" />
      <div class="hint-text">
        <div class="hint-meta">
          <span class="hint-app">Adam Stirtan</span>
          <span class="hint-time">now</span>
        </div>
        <span class="hint-title">Tap to win a free consultation</span>
        <span class="hint-body">Clear my name, claim your prize.</span>
      </div>
    </div>
    <div v-if="phase === 'playing'" class="hud">
      <span>{{ score.toLocaleString() }}</span>
      <span v-if="multiplier > 1" class="mult">x{{ multiplier }}</span>
    </div>
    <div v-if="phase === 'board'" class="panel" @click.stop>
      <h3>High scores</h3>
      <ol>
        <li v-for="(row,i) in board" :key="i" :class="{ you: row.you }">
          <span>{{ i+1 }}. {{ row.name }}</span><span>{{ row.score.toLocaleString() }}</span>
        </li>
      </ol>
      <button type="button" class="claim" @click="phase='claim'">Claim your free consultation</button>
    </div>
    <form v-else-if="phase === 'claim'" class="panel" @click.stop @submit.prevent="claim">
      <h3>You win!</h3>
      <p>Leave your email and I will be in touch about your free consultation.</p>
      <input v-model="email" type="email" required placeholder="you@example.com" autocomplete="email" />
      <p v-if="error" class="err">{{ error }}</p>
      <button type="submit" class="claim" :disabled="sending">{{ sending ? 'Sending...' : 'Claim it' }}</button>
    </form>
    <div v-else-if="phase === 'thanks'" class="panel" @click.stop>
      <h3>Thanks for playing</h3>
      <p>I will contact you soon about your free consultation.</p>
    </div>
    <button
      v-if="phase === 'idle' || phase === 'playing'"
      type="button"
      class="paddle"
      :style="{ left: `${paddleX * 100}%` }"
      aria-label="Play"
      @click="start"
    />
  </div>
</template>

<style scoped>
.phone-game { position: absolute; inset: 0; z-index: 2; cursor: pointer; }
.phone-game canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; transition: opacity 0.35s ease; }
.phone-game.playing canvas { opacity: 1; }
.phone-game.playing { touch-action: none; cursor: none; }
.paddle {
  position: absolute;
  bottom: 7px;
  width: 32%;
  height: 4px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.85);
  transform: translateX(-50%);
  cursor: pointer;
  transition: width 0.25s ease, height 0.25s ease, bottom 0.25s ease;
}
.paddle::before { content: ""; position: absolute; inset: -14px -8px; }
.phone-game:not(.playing) .paddle { animation: handle-pulse 1.8s ease-in-out infinite; }
@keyframes handle-pulse {
  0%, 55%, 100% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0); background: rgba(255, 255, 255, 0.85); }
  75% { box-shadow: 0 0 14px 3px rgba(255, 255, 255, 0.55); background: #ffffff; }
}
@media (prefers-reduced-motion: reduce) {
  .phone-game:not(.playing) .paddle { animation: none; }
}
.phone-game.playing .paddle { width: 24%; height: 8px; bottom: 10px; background: #fff; cursor: none; }

.hint {
  position: absolute;
  top: 44px;
  left: 10px;
  right: 10px;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 24px;
  color: #1c1c1e;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Arial, sans-serif;
  background: rgba(248, 248, 250, 0.78);
  -webkit-backdrop-filter: blur(24px) saturate(180%);
  backdrop-filter: blur(24px) saturate(180%);
  border: 0.5px solid rgba(255, 255, 255, 0.55);
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.28), inset 0 0.5px 0 rgba(255, 255, 255, 0.65);
  animation: hint-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.hint-icon {
  flex: 0 0 auto;
  width: 38px;
  height: 38px;
  border-radius: 9px;
  object-fit: cover;
  box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.08);
}
.hint-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.hint-meta { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
.hint-app {
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.01em;
  color: rgba(60, 60, 67, 0.72);
  text-transform: uppercase;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.hint-time { flex: 0 0 auto; font-size: 12px; color: rgba(60, 60, 67, 0.6); }
.hint-title { font-size: 15px; line-height: 1.25; font-weight: 600; letter-spacing: -0.01em; }
.hint-body { font-size: 15px; line-height: 1.3; font-weight: 400; color: rgba(28, 28, 30, 0.88); }
@keyframes hint-in {
  from { opacity: 0; transform: translateY(-18px) scale(0.97); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
@media (prefers-reduced-motion: reduce) {
  .hint { animation: none; }
}
@keyframes hint-bob { 0%,100%{transform:translate(-50%,0) rotate(-3deg) scale(1)} 50%{transform:translate(-50%,-5px) rotate(-1deg) scale(1.05)} }
.hud { position:absolute; top:26px; left:0; right:0; display:flex; justify-content:center; gap:8px; color:#fff; font-weight:900; font-size:20px; text-shadow:0 2px 8px rgba(0,0,0,.6); pointer-events:none; }
.mult { color:#fbbf24; }
.banner { position:absolute; bottom:36px; left:12px; right:12px; text-align:center; color:#fff; font-weight:700; font-size:14px; text-shadow:0 2px 8px rgba(0,0,0,.7); pointer-events:none; }
.panel { position:absolute; inset:0; display:flex; flex-direction:column; justify-content:center; gap:10px; padding:22px; color:#fff; cursor:default; }
.panel h3 { margin:0; font-size:24px; text-align:center; }
.panel p { margin:0; text-align:center; line-height:1.45; }
.panel ol { list-style:none; margin:4px 0; padding:0; display:grid; gap:4px; font-weight:700; }
.panel li { display:flex; justify-content:space-between; padding:4px 10px; border-radius:8px; background:rgba(255,255,255,.08); }
.panel li.you { background:#fbbf24; color:#171b3a; }
.panel input { padding:12px; border-radius:10px; border:0; font-size:16px; }
.claim { padding:13px; border:0; border-radius:999px; background:#fbbf24; color:#171b3a; font-weight:900; font-size:16px; cursor:pointer; }
.claim:disabled { opacity:.6; }
.err { color:#fda4af; }
</style>
