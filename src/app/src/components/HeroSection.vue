<script setup lang="ts">
import { RouterLink } from 'vue-router'
import HeroPhoneGame from './HeroPhoneGame.vue'
</script>

<template>
  <section class="hero" id="top">
    <div class="wrap hero-grid">
      <div>
        <h1>Hi, I&rsquo;m Adam Stirtan.</h1>
        <p class="lede">I&rsquo;m a software engineer, husband, and dad in Burlington, Ontario. I write about building with AI and running my own tech at home, and I make things for work and for fun.</p>
        <div class="hero-actions">
          <RouterLink class="btn btn-primary" :to="{ name: 'blog' }">Read the blog</RouterLink>
          <RouterLink class="btn btn-ghost hero-portfolio-link" :to="{ name: 'portfolio' }">View portfolio</RouterLink>
        </div>
      </div>
      <figure class="hero-profile">
        <div class="hero-portrait">
          <img src="/adam-photo.png" alt="Adam Stirtan" width="516" height="1058" fetchpriority="high" />
          <HeroPhoneGame />
        </div>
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
