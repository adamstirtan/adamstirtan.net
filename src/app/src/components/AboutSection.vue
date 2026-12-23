<script setup lang="ts">
import { RouterLink } from 'vue-router'
import TechLogos from './TechLogos.vue'
</script>

<template>
  <section class="section section-tint" id="about">
    <div class="wrap home-split meet-adam">
      <div>
        <p class="eyebrow">About me</p>
        <h2>I like hard problems and clean solutions.</h2>
        <p class="section-intro">I have spent 15+ years building software, cloud systems, and automations. These days I take on select projects where a practical tool can replace a pile of manual work.</p>
        <RouterLink class="section-more" :to="{ name: 'portfolio', hash: '#case-studies' }">See what I&rsquo;ve built <span aria-hidden="true">&rarr;</span></RouterLink>
      </div>
      <div>
        <h3 class="eyebrow">Tools I work with</h3>
        <TechLogos />
      </div>
    </div>
  </section>
</template>

<style scoped>
.meet-adam :deep(.tech-logos) { margin-top: 12px; }
</style>
