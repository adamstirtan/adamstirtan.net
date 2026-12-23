<script setup lang="ts">
import { RouterLink } from 'vue-router'
import HeroPhoneGame from './HeroPhoneGame.vue'
</script>

<template>
  <section class="hero" id="top">
    <div class="wrap hero-grid">
      <div>
        <p class="eyebrow hero-eyebrow">Adam Stirtan &middot; Burlington, Ontario</p>
        <h1>Hi, I&rsquo;m Adam. I build software, teach what I learn, and make things for fun.</h1>
        <p class="lede">I&rsquo;m a software engineer, husband, and dad. I write about code, AI, security, and building useful things, speak and mentor at student hackathons, and spend a lot of time making small tools and games.</p>
        <div class="hero-actions">
          <RouterLink class="btn btn-primary" to="/blog">Read the blog</RouterLink>
          <RouterLink class="btn btn-ghost hero-portfolio-link" to="/portfolio">See what I&rsquo;ve made <span aria-hidden="true">&rarr;</span></RouterLink>
        </div>
        <p class="hero-hello"><RouterLink to="/contact">Say hello</RouterLink></p>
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
.hero-eyebrow { color: var(--indigo-light); }
.hero-actions { display: flex; flex-wrap: wrap; gap: 12px; }
.hero-portfolio-link { color: #fff; border-color: var(--indigo-light); }
.hero-portfolio-link:hover { background: rgba(165, 180, 252, 0.16); border-color: #fff; }
.hero-portfolio-link:focus-visible { outline-color: #fff; }
.hero-hello { margin-top: 18px; }
.hero-hello a { color: #dce2f1; font-weight: 700; }
.hero-portrait :deep(img) { transition: filter 0.4s ease, transform 0.4s ease; }
.hero-portrait:has(.playing) img, .hero-portrait:has(.blurred) img { filter: blur(14px) brightness(0.55); }
</style>
