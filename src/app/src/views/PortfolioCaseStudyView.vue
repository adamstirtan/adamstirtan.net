<script setup lang="ts">
import { RouterLink } from 'vue-router'
import TechLogos from '../components/TechLogos.vue'
import type { PortfolioCaseStudy } from './portfolioCaseStudies'

defineProps<{ study: PortfolioCaseStudy }>()
</script>

<template>
  <article>
    <header class="hero study-hero">
      <div class="wrap">
        <p><RouterLink :to="{ name: 'portfolio', hash: `#${study.slug}` }">&larr; Portfolio overview</RouterLink></p>
        <h1>{{ study.project.name }}</h1>
        <p class="lede">{{ study.title }}</p>
      </div>
    </header>

    <div class="section">
      <div class="wrap study-layout" :class="{ 'study-portrait': study.screenshot.height > study.screenshot.width }">
        <div>
          <h2>The problem</h2>
          <p>{{ study.problem }}</p>
          <h2>What I built</h2>
          <p>{{ study.role }}</p>
          <TechLogos v-if="study.project.technologies" :technologies="study.project.technologies" />
        </div>

        <figure class="study-figure">
          <img :src="study.screenshot.src" :width="study.screenshot.width" :height="study.screenshot.height" :alt="study.screenshot.title" />
          <figcaption>{{ study.caption }}</figcaption>
        </figure>

        <div class="study-lessons">
          <h2>What I learned</h2>
          <p>{{ study.lesson }}</p>
          <div class="study-links">
            <a v-if="study.project.url" class="btn btn-primary" :href="study.project.url">Try the simulation</a>
            <RouterLink class="btn btn-ghost" :to="`/blog/${study.article}`">Read the technical write-up <span aria-hidden="true">&rarr;</span></RouterLink>
          </div>
        </div>
      </div>
    </div>
  </article>
</template>

<style scoped>
.study-hero { padding-block: clamp(36px, 6vw, 80px); }
.study-hero a { color: var(--indigo-light); font-weight: 600; }
.study-hero a:focus-visible { outline-color: #fff; }
.study-hero .lede { margin-bottom: 0; }
.study-layout { display: grid; align-items: start; gap: 32px; }
.study-figure { margin: 0; }
.study-portrait .study-figure { max-width: 260px; justify-self: center; }
.study-figure img { display: block; width: 100%; height: auto; border: 1px solid var(--line); border-radius: var(--radius); }
.study-figure figcaption { margin-top: 10px; color: var(--muted); font-size: .9rem; }
.study-lessons { border-top: 1px solid var(--line); padding-top: 28px; }
.study-links { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-top: 24px; }
@media (min-width: 800px) {
  .study-layout { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px 56px; }
  .study-layout.study-portrait { grid-template-columns: minmax(0, 1fr) minmax(0, .55fr); }
  .study-figure { grid-column: 2; grid-row: 1 / span 2; }
}
</style>
