<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'

const incidents = [
  {
    stat: 'US$25M',
    label: 'sent after one deepfake video call',
    href: 'https://www.bleepingcomputer.com/news/security/from-deepfakes-to-helpdesk-impersonation-why-stronger-verification-matters/',
    link: 'The Arup case',
  },
  {
    stat: 'US$3.05B',
    label: 'lost to fake invoices and email in 2025',
    href: 'https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf',
    link: 'FBI IC3 report',
  },
  {
    stat: '1 morning',
    label: 'of ransomware shutdown at Ganong',
    href: 'https://acadiabroadcasting.ca/ganong-in-st-stephen-hit-by-ransomware-cyber-attack/',
    link: 'The Ganong incident',
  },
]

const checks = ['Email', 'MFA', 'Backups', 'Access', 'Exposed services']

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
    <div class="wrap">
      <div class="ai-hero">
        <p class="eyebrow">AI Security Audit</p>
        <h2 id="ai-security-title">The con got convincing.<br />Get hard to con.</h2>
        <p class="ai-sub">A familiar face. A perfect invoice. AI removed every tell.</p>
      </div>

      <figure ref="chart" class="ai-chart" :class="{ visible }">
        <figcaption>
          <strong>US$20.9B</strong>
          <span>reported losses in 2025. Fourteen times a decade ago.</span>
        </figcaption>
        <div class="ai-chart-bars" role="img" aria-label="Bar chart of reported internet crime losses rising from 1.5 billion US dollars in 2016 to 20.9 billion in 2025, with projected estimates of 23.7 billion in 2026 and 27.2 billion in 2027">
          <div v-for="(d, i) in losses" :key="d.year" class="ai-bar-col" :class="{ projected: d.projected }">
            <span class="ai-bar-value">{{ d.value.toFixed(1) }}<span v-if="d.projected" class="ai-bar-est"> est.</span></span>
            <div class="ai-bar-track">
              <div
                class="ai-bar"
                :style="{ height: visible ? `${(d.value / max) * 100}%` : '0%', transitionDelay: `${i * 90}ms` }"
              ></div>
            </div>
            <span class="ai-bar-year">{{ d.year }}</span>
          </div>
        </div>
        <p class="ai-chart-source">
          FBI IC3 reported losses, US$ billions, 2016 to 2025.
          <a href="https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf" target="_blank" rel="noopener">Source</a>.
          2026 and 2027 projected from the 2021 to 2025 trend, not FBI figures.
        </p>
      </figure>

      <div class="ai-incidents">
        <a v-for="item in incidents" :key="item.stat" class="ai-incident" :href="item.href" target="_blank" rel="noopener">
          <strong>{{ item.stat }}</strong>
          <span>{{ item.label }}</span>
          <em>{{ item.link }} <span aria-hidden="true">&rarr;</span></em>
        </a>
      </div>

      <div class="ai-close">
        <h3>I find the weak spots<br />before they do.</h3>
        <p>I build business systems. I know where they break.</p>
        <ul class="ai-checks" aria-label="What the audit checks">
          <li v-for="check in checks" :key="check">{{ check }}</li>
        </ul>
        <RouterLink class="btn btn-primary ai-cta" :to="{ name: 'contact', query: { topic: 'ai-security-audit' } }">Book a free review call</RouterLink>
        <p class="ai-terms">Scan and review call free. Written assessment or fixes: paid, agreed up front.</p>
        <p class="ai-scope">Practical hardening, not a formal penetration test.</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ai-security { padding-block: clamp(88px, 12vw, 144px); }
.ai-hero { text-align: center; margin-bottom: clamp(48px, 7vw, 80px); }
.ai-hero .eyebrow { margin-bottom: 18px; }
.ai-hero h2 {
  max-width: none;
  margin: 0;
  font-size: clamp(2.7rem, 7vw, 5.2rem);
  font-weight: 800;
  line-height: 1.04;
  letter-spacing: -0.035em;
}
.ai-sub {
  margin: 24px auto 0;
  color: var(--muted);
  font-size: clamp(1.15rem, 2.4vw, 1.5rem);
  line-height: 1.35;
  letter-spacing: -0.01em;
}

.ai-chart {
  margin: 0;
  padding: clamp(28px, 5vw, 56px);
  border-radius: 28px;
  background: var(--bg-soft);
}
.ai-chart figcaption { text-align: center; margin-bottom: clamp(28px, 4vw, 44px); }
.ai-chart figcaption strong {
  display: block;
  font-size: clamp(3rem, 8vw, 5.5rem);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.04em;
  color: var(--indigo);
}
.ai-chart figcaption span {
  display: block;
  margin-top: 10px;
  color: var(--muted);
  font-size: clamp(1rem, 2vw, 1.2rem);
}
.ai-chart-bars {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: clamp(4px, 1.5vw, 14px);
  align-items: end;
}
.ai-bar-col {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  justify-items: center;
  gap: 6px;
  min-width: 0;
}
.ai-bar-value {
  max-width: 100%;
  text-align: center;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--indigo);
}
.ai-bar-track {
  display: flex;
  align-items: flex-end;
  box-sizing: border-box;
  width: min(100%, 56px);
  height: 200px;
  border-bottom: 2px solid var(--line-strong);
}
.ai-bar {
  box-sizing: border-box;
  width: 100%;
  min-height: 0;
  border-radius: 8px 8px 0 0;
  background: linear-gradient(180deg, var(--lavender), var(--indigo));
  transition: height 900ms cubic-bezier(0.22, 1, 0.36, 1);
}
.ai-bar-col.projected .ai-bar {
  background: repeating-linear-gradient(45deg, rgba(224, 101, 90, 0.45) 0 6px, rgba(176, 58, 48, 0.18) 6px 12px);
  border: 1px dashed rgba(176, 58, 48, 0.65);
  border-bottom: 0;
}
.ai-bar-col.projected .ai-bar-value, .ai-bar-col.projected .ai-bar-year { color: #b03a30; }
.ai-bar-year { max-width: 100%; text-align: center; font-family: var(--font-mono); font-size: 0.78rem; color: var(--muted); }
.ai-chart-source { margin: 22px 0 0; text-align: center; color: var(--muted); font-size: 0.82rem; }
@media (prefers-reduced-motion: reduce) {
  .ai-bar { transition: none; }
}

.ai-incidents {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(28px, 5vw, 64px);
  margin-top: clamp(56px, 8vw, 88px);
  text-align: center;
}
.ai-incident { display: grid; justify-items: center; gap: 8px; color: var(--text); }
.ai-incident:hover { text-decoration: none; }
.ai-incident:hover em { text-decoration: underline; }
.ai-incident strong {
  font-size: clamp(2rem, 4.5vw, 3.2rem);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.035em;
}
.ai-incident span { color: var(--muted); line-height: 1.4; max-width: 24ch; }
.ai-incident em { font-style: normal; font-weight: 600; font-size: 0.92rem; color: var(--indigo); }

.ai-close { text-align: center; margin-top: clamp(72px, 10vw, 120px); }
.ai-close h3 {
  margin: 0;
  font-size: clamp(2.2rem, 5.5vw, 4rem);
  font-weight: 800;
  line-height: 1.06;
  letter-spacing: -0.035em;
}
.ai-close > p:first-of-type {
  margin: 20px auto 0;
  color: var(--muted);
  font-size: clamp(1.1rem, 2.2vw, 1.35rem);
}
.ai-checks {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin: 36px auto 0;
  padding: 0;
  list-style: none;
}
.ai-checks li {
  margin: 0;
  padding: 8px 18px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  font-weight: 600;
  font-size: 0.95rem;
}
.ai-cta {
  margin-top: 40px;
  padding: 16px 34px;
  border-radius: 999px;
  font-size: 1.05rem;
}
.ai-terms { margin: 22px auto 0; color: var(--muted); font-size: 0.95rem; }
.ai-scope { margin: 6px auto 0; color: var(--muted); font-size: 0.85rem; }

@media (max-width: 820px) {
  .ai-bar-track { height: 140px; }
  .ai-bar-value { font-size: 0.68rem; }
  .ai-bar-year { font-size: 0.66rem; }
}
@media (max-width: 640px) {
  .ai-incidents { grid-template-columns: minmax(0, 1fr); gap: 40px; }
  /* Skip every other label so values and years stay readable on phones. */
  .ai-bar-col:nth-child(odd) .ai-bar-value,
  .ai-bar-col:nth-child(odd) .ai-bar-year { visibility: hidden; }
  .ai-bar-value, .ai-bar-year { white-space: nowrap; }
  .ai-bar-est { display: none; }
  .ai-chart { padding-inline: 16px; border-radius: 22px; }
  .ai-chart-bars { gap: 3px; }
}
</style>
