<script setup lang="ts">
import ContactForm from '../components/ContactForm.vue'
</script>

<template>
  <section class="section contact-page-hero">
    <div class="wrap contact-grid contact-page-grid">
      <div>
        <p class="eyebrow">Say hello</p>
        <h1>Say hello.</h1>
        <p class="section-intro">Speaking and mentoring invitations, interesting problems, replies to the blog, and kind notes are all welcome. Based in Burlington, Ontario, and happy to travel around Halton and the GTA for talks.</p>
        <aside class="contact-direct glass-panel">
          <h2>Prefer email?</h2>
          <p><a href="mailto:adamstirtan@gmail.com">adamstirtan@gmail.com</a></p>
          <p class="muted">Burlington, Ontario</p>
        </aside>
      </div>
      <ContactForm />
    </div>
  </section>
</template>
