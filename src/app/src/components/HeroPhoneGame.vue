<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const root = ref<HTMLElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)
const playing = ref(false)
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
let pierceLeft = 0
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
  burst(b)
  if (canDrop && Math.random() < 0.07) {
    const kinds: PowerKind[] = ['guns', 'big', 'bomb']
    drops.push({ x: b.x + b.w / 2, y: b.y + b.h / 2, kind: kinds[Math.floor(Math.random() * kinds.length)]! })
  }
}
function applyPower(kind: PowerKind, now: number) {
  if (kind === 'guns') { gunsUntil = now + 8000; nextShot = 0 }
  else if (kind === 'big') { bigUntil = now + 10000; pierceLeft = 3 }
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
      if (now < bigUntil && pierceLeft > 0) {
        pierceLeft--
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
  if (bricks.every(b => !b.alive)) { message = 'Congratulations!'; messageUntil = now + 1800; buildBricks() }
  draw()
  raf = requestAnimationFrame(step)
}

function start() {
  if (playing.value) return
  playing.value = true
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
  <div ref="root" class="phone-game" :class="{ playing }" @pointermove="move" @pointerdown="move" @click="start">
    <canvas ref="canvas" aria-hidden="true" />
    <button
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
.phone-game:not(.playing) .paddle { animation: handle-pulse 4.5s ease-in-out infinite; }
@keyframes handle-pulse {
  0%, 72%, 100% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0); background: rgba(255, 255, 255, 0.85); }
  82% { box-shadow: 0 0 14px 3px rgba(255, 255, 255, 0.55); background: #ffffff; }
}
@media (prefers-reduced-motion: reduce) {
  .phone-game:not(.playing) .paddle { animation: none; }
}
.phone-game.playing .paddle { width: 24%; height: 8px; bottom: 10px; background: #fff; cursor: none; }
</style>
