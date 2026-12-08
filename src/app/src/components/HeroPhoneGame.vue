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
let bricks: Brick[] = []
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
  ctx.fillStyle = '#ffffff'
  ctx.beginPath()
  ctx.arc(ball.x * width, ball.y * height, ball.r * width, 0, Math.PI * 2)
  ctx.fill()
}

function step(now: number) {
  if (!playing.value) return
  const dt = Math.min(0.032, last ? (now - last) / 1000 : 0.016)
  last = now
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
  if (ball.y > 1.05) resetBall()
  for (const b of bricks) {
    if (!b.alive) continue
    if (ball.x + ball.r > b.x && ball.x - ball.r < b.x + b.w && ball.y + ball.r > b.y && ball.y - ball.r < b.y + b.h) {
      b.alive = false
      const overlapX = Math.min(ball.x + ball.r - b.x, b.x + b.w - (ball.x - ball.r))
      const overlapY = Math.min(ball.y + ball.r - b.y, b.y + b.h - (ball.y - ball.r))
      if (overlapX < overlapY) ball.vx *= -1
      else ball.vy *= -1
      break
    }
  }
  if (bricks.every(b => !b.alive)) buildBricks()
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
  <div ref="root" class="phone-game" :class="{ playing }" @pointermove="move" @pointerdown="move">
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
.phone-game { position: absolute; inset: 0; z-index: 2; }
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
.phone-game.playing .paddle { width: 24%; height: 8px; bottom: 10px; background: #fff; cursor: none; }
</style>
