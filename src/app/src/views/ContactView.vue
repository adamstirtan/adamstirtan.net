<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import ContactForm from '../components/ContactForm.vue'
import ContactMap from '../components/ContactMap.vue'

const route = useRoute()
const isAuditRequest = computed(() => route.query.topic === 'ai-security-audit')
</script>

<template>
  <section class="section contact-page-hero">
    <div class="wrap contact-grid contact-page-grid">
      <div>
        <p class="eyebrow">{{ isAuditRequest ? 'AI Security Audit' : 'Contact' }}</p>
        <h1>{{ isAuditRequest ? 'Book your free review call.' : 'Tell me what you’re trying to build.' }}</h1>
        <p class="section-intro">{{ isAuditRequest ? 'Leave your name and email. I’ll reply to set up a call to walk through the findings.' : 'Answer two quick questions and leave your email. I’ll reply and we can work out whether I’m the right person for it.' }}</p>

        <aside class="contact-direct glass-panel">
          <h2>Prefer to reach out directly?</h2>
          <p><a href="tel:+13657781337">(365) 778-1337</a></p>
          <p><a href="mailto:adamstirtan@gmail.com">adamstirtan@gmail.com</a></p>
          <p class="muted">Burlington, Ontario<br />Serving the GTA and beyond, in person and remote.</p>
        </aside>
      </div>
      <ContactForm />
    </div>
  </section>

  <section class="section section-tint contact-page-location" aria-labelledby="contact-location-title">
    <div class="wrap">
      <p class="eyebrow">Where I work</p>
      <h2 id="contact-location-title">Based in Burlington, Ontario.</h2>
      <ContactMap />
    </div>
  </section>
</template>
