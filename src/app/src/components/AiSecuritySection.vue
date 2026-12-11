<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'

const cards = [
  {
    title: 'The fake boss on a video call',
    body: 'In 2024 an Arup finance employee sent about US$25 million after a video call where the CFO and colleagues were deepfakes. Seeing a familiar face is no longer proof.',
    href: 'https://www.bleepingcomputer.com/news/security/from-deepfakes-to-helpdesk-impersonation-why-stronger-verification-matters/',
    link: 'The Arup case',
  },
  {
    title: 'The invoice that looks routine',
    body: 'Business email compromise cost victims US$3.05 billion in reported losses in 2025. It usually looks like a supplier invoice or a bank-detail change, not a hacker in a hoodie.',
    href: 'https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf',
    link: 'FBI IC3 2025 report',
  },
  {
    title: 'The morning nothing opens',
    body: 'Ransomware disrupted operations at Ganong Bros. in New Brunswick in 2025. For a small team, the question is simple: could you restore yesterday and keep working?',
    href: 'https://acadiabroadcasting.ca/ganong-in-st-stephen-hit-by-ransomware-cyber-attack/',
    link: 'The Ganong incident',
  },
]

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
      <p class="eyebrow">AI Security Audit</p>
      <h2 id="ai-security-title">AI made attacks faster. The defences are still mostly boring.</h2>
      <p class="section-intro">
        The FBI numbers are abstract. The way in is usually familiar: a boss, an invoice, a login page. AI just makes the fake convincing, fast, and cheap to send to everyone.
      </p>

      <figure ref="chart" class="ai-chart" :class="{ visible }">
        <figcaption>
          <strong>Reported internet-crime losses keep climbing</strong>
          <span>US$ billions per year, FBI Internet Crime Complaint Center</span>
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
          Source: FBI IC3 annual reports, 2016 to 2025.
          <a href="https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf" target="_blank" rel="noopener">2025 report (PDF)</a>.
          Reported losses only. Most incidents are never reported. 2026 and 2027 are projections, estimated from the linear trend in reported losses from 2021 to 2025. They are not FBI figures.
        </p>
      </figure>

      <p class="ai-security-bridge">That is the pattern behind the chart. Not movie hacking. A trusted person, a routine payment, or one weak account, with AI removing the spelling mistakes and awkward pauses that used to give it away.</p>

      <div class="ai-security-cards">
        <article v-for="card in cards" :key="card.title" class="ai-security-card">
          <h3>{{ card.title }}</h3>
          <p>{{ card.body }}</p>
          <a :href="card.href" target="_blank" rel="noopener">{{ card.link }} <span aria-hidden="true">&rarr;</span></a>
        </article>
      </div>

      <div class="ai-security-offer">
        <h3 class="ai-security-offer-title">Free to review. Yours to keep, if you want it.</h3>
        <div>
          <p>
            I build and run business systems, so I check the places attackers actually use: email that can be faked, accounts without MFA, backups nobody has tested, and payment habits a convincing fake can exploit. I scan the basics, then walk you through the findings on a call, free, in plain language and in priority order. A written copy of the assessment, or the work to fix what it finds, is paid work we agree on up front.
          </p>
          <p class="ai-security-scope">Practical hardening, not a formal penetration test or compliance audit. If you need one of those, I will say so.</p>
          <div class="ai-security-actions">
            <RouterLink class="btn btn-primary" :to="{ name: 'contact', query: { topic: 'ai-security-audit' } }">Book a free review call</RouterLink>
            <RouterLink class="ai-security-blog" :to="{ name: 'blog' }">Security notes <span aria-hidden="true">&rarr;</span></RouterLink>
          </div>
        </div>
        <ul class="ai-security-covers">
          <li>Email authentication and impersonation</li>
          <li>MFA, passwords, and access</li>
          <li>Backups and restore testing</li>
          <li>Exposed services, forgotten accounts</li>
          <li>AI-written phishing, what to watch for</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ai-chart {
  margin: 36px 0 0;
  padding: clamp(20px, 4vw, 32px);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--bg-soft);
}
.ai-chart figcaption { display: grid; gap: 2px; margin-bottom: 20px; }
.ai-chart figcaption span { color: var(--muted); font-size: 0.95rem; }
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
  height: 180px;
  border-bottom: 2px solid var(--line-strong);
}
.ai-bar {
  box-sizing: border-box;
  width: 100%;
  min-height: 0;
  border-radius: 6px 6px 0 0;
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
.ai-chart-source { margin: 16px 0 0; color: var(--muted); font-size: 0.88rem; }
@media (prefers-reduced-motion: reduce) {
  .ai-bar { transition: none; }
}
.ai-security-bridge { max-width: 760px; margin: 28px 0 0; font-size: 1.08rem; }
.ai-security-card a { display: inline-block; margin-top: 14px; font-weight: 700; }
.ai-security-cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  margin-top: 20px;
}
.ai-security-card {
  background: var(--bg-card);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 22px 26px;
  box-shadow: 0 1px 3px rgba(26, 34, 51, 0.05);
}
.ai-security-card p { color: var(--muted); margin-bottom: 0; }
.ai-security-offer {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
  gap: clamp(24px, 4vw, 48px);
  align-items: center;
  margin-top: 20px;
  padding: clamp(24px, 4vw, 40px);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--gradient-light);
}
.ai-security-offer h3 { font-size: clamp(1.4rem, 3vw, 1.9rem); }
.ai-security-offer-title { grid-column: 1 / -1; margin: 0; }
.ai-security-covers { margin: 0; }
.ai-security-scope { color: var(--muted); }
.ai-security-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px 24px;
  margin-top: 20px;
}
.ai-security-blog { font-weight: 700; }
@media (max-width: 820px) {
  .ai-security-cards, .ai-security-offer { grid-template-columns: minmax(0, 1fr); }
  .ai-bar-track { height: 130px; }
  .ai-bar-value { font-size: 0.68rem; }
  .ai-bar-year { font-size: 0.66rem; }
}
@media (max-width: 640px) {
  /* Skip every other label so values and years stay readable on phones.
     Even columns stay visible, which keeps the latest 2027 projection. */
  .ai-bar-col:nth-child(odd) .ai-bar-value,
  .ai-bar-col:nth-child(odd) .ai-bar-year { visibility: hidden; }
  .ai-bar-value, .ai-bar-year { white-space: nowrap; }
  /* The hatched bars and source note already mark projections. Dropping
     the suffix keeps the last label inside the chart on phones. */
  .ai-bar-est { display: none; }
  .ai-chart { padding-inline: 14px; }
  .ai-chart-bars { gap: 3px; }
}
</style>
