<script setup lang="ts">
import ContactForm from './ContactForm.vue'
</script>

<template>
  <section class="section contact" id="contact">
    <div class="wrap home-split home-contact">
      <div>
        <p class="eyebrow">Say hello</p>
        <h2>Want to talk code, speaking, or a project?</h2>
        <p class="section-intro">Speaking and mentoring invitations, interesting problems, replies to the blog, and kind notes are all welcome.</p>
        <div class="contact-direct">
          <p><a href="mailto:adamstirtan@gmail.com">adamstirtan@gmail.com</a></p>
          <p class="muted">Burlington, Ontario</p>
        </div>
      </div>
      <ContactForm />
    </div>
  </section>
</template>
