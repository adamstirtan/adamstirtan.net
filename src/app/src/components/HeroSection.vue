<script setup lang="ts">
import { RouterLink } from 'vue-router'
import HeroPhone from './HeroPhone.vue'
</script>

<template>
  <section class="hero" id="top">
    <div class="wrap hero-grid">
      <div>
        <h1>Hi, I&rsquo;m Adam Stirtan.</h1>
        <p class="lede">I&rsquo;m a software engineer, husband, and dad in Burlington, Ontario. I write about hands-on AI, self-hosting, and the games and apps I build.</p>
        <div class="hero-actions">
          <RouterLink class="btn btn-primary" :to="{ name: 'blog' }">Read the blog</RouterLink>
          <RouterLink class="btn btn-ghost hero-portfolio-link" :to="{ name: 'portfolio' }">View portfolio</RouterLink>
        </div>
      </div>
      <HeroPhone />
    </div>
  </section>
</template>

<style scoped>
.hero-actions { display: flex; flex-wrap: wrap; gap: 12px; }
.hero-portfolio-link { color: #fff; border-color: var(--indigo-light); }
.hero-portfolio-link:hover { background: rgba(165, 180, 252, 0.16); border-color: #fff; }
.hero-portfolio-link:focus-visible { outline-color: #fff; }
@media (max-width: 640px) {
  .hero { padding: 40px 0 34px; }
  .hero-grid { gap: 24px; }
  .hero .lede { font-size: 1.125rem; }
  .hero-actions .btn { padding-inline: 10px; }
}
</style>
