<script setup lang="ts">
import { RouterLink } from 'vue-router'

const cards = [
  {
    title: 'Email that is hard to fake',
    body: 'SPF, DKIM, and DMARC set up properly, so your domain is harder to impersonate and real mail still gets through.',
  },
  {
    title: 'Accounts that are hard to steal',
    body: 'Multi-factor authentication everywhere it matters, unique passwords in a manager, and old accounts and access cleaned up.',
  },
  {
    title: 'Systems that recover',
    body: 'Backups that are tested, not just scheduled. Updates applied. Exposed services reviewed, so the only doors open are the ones you meant to open.',
  },
]

const covers = [
  'Email authentication and impersonation risk',
  'MFA, passwords, and who has access to what',
  'Backups and whether a restore actually works',
  'Publicly exposed services and forgotten accounts',
  'What your staff should watch for in AI-written phishing',
]
</script>

<template>
  <section class="section ai-security" id="ai-security-audit" aria-labelledby="ai-security-title">
    <div class="wrap">
      <p class="eyebrow">Security, in plain language</p>
      <h2 id="ai-security-title">AI made attacks faster. The defences are still mostly boring.</h2>
      <p class="section-intro">
        Attackers now use AI to find weak spots, write convincing phishing emails, and move faster than a small team can patch. That sounds dramatic, but the things that actually stop most break-ins have not changed much. They are just easier to neglect than they used to be.
      </p>

      <div class="ai-security-cards">
        <article v-for="card in cards" :key="card.title" class="ai-security-card">
          <h3>{{ card.title }}</h3>
          <p>{{ card.body }}</p>
        </article>
      </div>

      <div class="ai-security-offer">
        <div>
          <p class="eyebrow">AI Security Audit</p>
          <h3>A practical security audit for small teams</h3>
          <p>
            I review the basics that matter most for a business your size and walk you through what I find, in order of importance. No scare tactics, no 90-page report, no tools you do not need.
          </p>
          <p>
            The initial scans and assessment are free to review with me over a call, so you can hear the findings and ask questions before deciding anything. If you want a written copy of the assessment to keep, or you would like me to do the work it recommends, that is paid work we agree on up front.
          </p>
          <p class="ai-security-scope">
            This is practical hardening and hygiene. It is not a formal penetration test or compliance audit. If you need one of those, I will tell you and help you find the right person.
          </p>
          <div class="ai-security-actions">
            <RouterLink class="btn btn-primary" :to="{ name: 'contact' }">Book a free review call</RouterLink>
            <RouterLink class="ai-security-blog" :to="{ name: 'blog' }">Read my notes on security <span aria-hidden="true">&rarr;</span></RouterLink>
          </div>
        </div>
        <div>
          <h4>What it covers</h4>
          <ul>
            <li v-for="item in covers" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ai-security-cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  margin-top: 36px;
}
.ai-security-card {
  background: var(--bg-card);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 26px;
  box-shadow: 0 1px 3px rgba(26, 34, 51, 0.05);
}
.ai-security-card p { color: var(--muted); margin-bottom: 0; }
.ai-security-offer {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
  gap: clamp(24px, 4vw, 48px);
  margin-top: 20px;
  padding: clamp(24px, 4vw, 40px);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--gradient-light);
}
.ai-security-offer h3 { font-size: clamp(1.4rem, 3vw, 1.9rem); }
.ai-security-offer h4 { margin: 0 0 0.75em; font-size: 1.05rem; }
.ai-security-offer ul { margin-bottom: 0; }
.ai-security-scope { color: var(--muted); }
.ai-security-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px 24px;
  margin-top: 24px;
}
.ai-security-blog { font-weight: 700; }
@media (max-width: 820px) {
  .ai-security-cards, .ai-security-offer { grid-template-columns: minmax(0, 1fr); }
}
</style>
