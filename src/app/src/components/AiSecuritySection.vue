<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'

// Reported internet-crime losses, FBI IC3 annual reports (US$ billions).
const losses = [
  { year: 2016, value: 1.5 },
  { year: 2017, value: 1.4 },
  { year: 2018, value: 2.7 },
  { year: 2019, value: 3.5 },
  { year: 2020, value: 4.2 },
  { year: 2021, value: 6.9 },
  { year: 2022, value: 10.3 },
  { year: 2023, value: 12.5 },
  { year: 2024, value: 16.6 },
  { year: 2025, value: 20.9 },
  // Projected: linear trend fitted to 2021 to 2025 reported losses.
  { year: 2026, value: 23.7, projected: true },
  { year: 2027, value: 27.2, projected: true },
]
const max = Math.max(...losses.map((d) => d.value))

const chart = ref<HTMLElement | null>(null)
const visible = ref(false)
let observer: IntersectionObserver | null = null

onMounted(() => {
  if (!chart.value || typeof IntersectionObserver === 'undefined') {
    visible.value = true
    return
  }
  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        visible.value = true
        observer?.disconnect()
      }
    },
    { threshold: 0.35 },
  )
  observer.observe(chart.value)
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <section class="section ai-security" id="ai-security-audit" aria-labelledby="ai-security-title">
    <div class="wrap ai-grid">
      <div class="ai-copy">
        <p class="eyebrow">AI Security Audit</p>
        <h2 id="ai-security-title">The next cybercrime story doesn't have to be yours.</h2>
        <p class="ai-sub">
          AI removed every tell from the fake invoice and the familiar voice. I check the weak
          spots in your email, accounts, backups, and access, then tell you what to fix first.
        </p>
        <div class="ai-actions">
          <RouterLink class="btn btn-primary ai-cta" :to="{ name: 'contact', query: { topic: 'ai-security-audit' } }">Book a free review call</RouterLink>
          <p class="ai-terms">Scan and review call free. Written assessment or fixes: paid, agreed up front.</p>
        </div>
      </div>

      <figure ref="chart" class="ai-chart" :class="{ visible }">
        <figcaption>
          <strong>US$20.9B</strong>
          <span>reported losses in 2025, fourteen times a decade ago.</span>
        </figcaption>
        <div class="ai-chart-bars" role="img" aria-label="Bar chart of reported internet crime losses rising from 1.5 billion US dollars in 2016 to 20.9 billion in 2025, with projected estimates of 23.7 billion in 2026 and 27.2 billion in 2027">
          <div v-for="(d, i) in losses" :key="d.year" class="ai-bar-col" :class="{ projected: d.projected }">
            <span class="ai-bar-value">{{ d.value.toFixed(1) }}</span>
            <div class="ai-bar-track">
              <div
                class="ai-bar"
                :style="{ height: visible ? `${(d.value / max) * 100}%` : '0%', transitionDelay: `${i * 70}ms` }"
              ></div>
            </div>
            <span class="ai-bar-year">{{ d.year }}</span>
          </div>
        </div>
        <p class="ai-chart-source">
          FBI IC3 reported losses, US$ billions.
          <a href="https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf" target="_blank" rel="noopener">Source</a>.
          2026 and 2027 projected, not FBI figures.
        </p>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.ai-security { padding-block: clamp(48px, 7vw, 72px); }
.ai-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  gap: clamp(32px, 5vw, 64px);
  align-items: center;
}
.ai-copy .eyebrow { margin-bottom: 14px; }
.ai-copy h2 {
  max-width: 16ch;
  margin: 0;
  font-size: clamp(2.1rem, 4.2vw, 3.4rem);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.035em;
}
.ai-sub {
  margin: 18px 0 0;
  color: var(--muted);
  font-size: clamp(1.02rem, 1.8vw, 1.18rem);
  line-height: 1.5;
  max-width: 46ch;
}
.ai-actions { margin-top: 28px; }
.ai-cta { padding: 14px 30px; border-radius: 999px; font-size: 1.02rem; }
.ai-terms { margin: 14px 0 0; color: var(--muted); font-size: 0.88rem; }

.ai-chart {
  margin: 0;
  padding: clamp(20px, 3vw, 32px);
  border-radius: 24px;
  background: var(--bg-soft);
}
.ai-chart figcaption { display: flex; align-items: baseline; flex-wrap: wrap; gap: 6px 14px; margin-bottom: 20px; }
.ai-chart figcaption strong {
  font-size: clamp(2.2rem, 4.5vw, 3.2rem);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.04em;
  color: var(--indigo);
}
.ai-chart figcaption span { color: var(--muted); font-size: 0.98rem; }
.ai-chart-bars {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: clamp(3px, 1vw, 10px);
  align-items: end;
}
.ai-bar-col {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  justify-items: center;
  gap: 5px;
  min-width: 0;
}
.ai-bar-value {
  max-width: 100%;
  text-align: center;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--indigo);
}
.ai-bar-track {
  display: flex;
  align-items: flex-end;
  box-sizing: border-box;
  width: min(100%, 44px);
  height: 130px;
  border-bottom: 2px solid var(--line-strong);
}
.ai-bar {
  box-sizing: border-box;
  width: 100%;
  min-height: 0;
  border-radius: 6px 6px 0 0;
  background: linear-gradient(180deg, var(--lavender), var(--indigo));
  transition: height 800ms cubic-bezier(0.22, 1, 0.36, 1);
}
.ai-bar-col.projected .ai-bar {
  background: repeating-linear-gradient(45deg, rgba(224, 101, 90, 0.45) 0 6px, rgba(176, 58, 48, 0.18) 6px 12px);
  border: 1px dashed rgba(176, 58, 48, 0.65);
  border-bottom: 0;
}
.ai-bar-col.projected .ai-bar-value, .ai-bar-col.projected .ai-bar-year { color: #b03a30; }
.ai-bar-year { max-width: 100%; text-align: center; font-family: var(--font-mono); font-size: 0.7rem; color: var(--muted); }
.ai-chart-source { margin: 14px 0 0; color: var(--muted); font-size: 0.78rem; }
@media (prefers-reduced-motion: reduce) {
  .ai-bar { transition: none; }
}

@media (max-width: 860px) {
  .ai-grid { grid-template-columns: minmax(0, 1fr); gap: 28px; }
  .ai-bar-track { height: 110px; }
}
@media (max-width: 640px) {
  /* Skip every other label so values and years stay readable on phones. */
  .ai-bar-col:nth-child(odd) .ai-bar-value,
  .ai-bar-col:nth-child(odd) .ai-bar-year { visibility: hidden; }
  .ai-bar-value, .ai-bar-year { white-space: nowrap; font-size: 0.64rem; }
  .ai-chart { padding-inline: 16px; border-radius: 20px; }
  .ai-chart-bars { gap: 3px; }
}
</style>
