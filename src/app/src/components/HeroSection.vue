<script setup lang="ts">
import { RouterLink } from 'vue-router'
import HeroPhoneGame from './HeroPhoneGame.vue'
</script>

<template>
  <section class="hero" id="top">
    <div class="wrap hero-grid">
      <div>
        <h1>I build software that makes work simpler.</h1>
        <p class="lede">I&rsquo;m Adam Stirtan, a software engineer in Burlington. I build custom tools, automations, and small systems for people whose off-the-shelf software almost fits.</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#contact">Contact</a>
          <RouterLink class="btn btn-ghost hero-portfolio-link" :to="{ name: 'portfolio' }">View portfolio <span aria-hidden="true">&rarr;</span></RouterLink>
        </div>
      </div>
      <figure class="hero-profile">
        <div class="hero-portrait">
          <img src="/adam-photo.png" alt="Adam Stirtan" width="516" height="1058" fetchpriority="high" />
          <HeroPhoneGame />
        </div>
        <figcaption class="eyebrow">Adam Stirtan / Software engineer</figcaption>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.hero-actions { display: flex; flex-wrap: wrap; gap: 12px; }
.hero-portfolio-link { color: #fff; border-color: var(--indigo-light); }
.hero-portfolio-link:hover { background: rgba(165, 180, 252, 0.16); border-color: #fff; }
.hero-portfolio-link:focus-visible { outline-color: #fff; }
.hero-portrait :deep(img) { transition: filter 0.4s ease, transform 0.4s ease; }
.hero-portrait:has(.playing) img, .hero-portrait:has(.blurred) img { filter: blur(14px) brightness(0.55); }
</style>
