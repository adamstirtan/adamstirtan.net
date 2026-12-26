<script setup lang="ts">
import { shallowRef, useTemplateRef, watchPostEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import TechLogos from '../components/TechLogos.vue'
import { caseStudyLocation, portfolioCaseStudies } from './portfolioCaseStudies'
import { featuredProjects, portfolioProjects, type ProjectScreenshot } from './portfolioProjects'

const route = useRoute()
const caseStudies = useTemplateRef<HTMLElement>('caseStudies')
const screenshotDialog = useTemplateRef<HTMLDialogElement>('screenshotDialog')
const activeScreenshot = shallowRef<ProjectScreenshot>()

function openProject(anchor: string) {
  const panel = document.getElementById(anchor)
  if (panel instanceof HTMLDetailsElement && caseStudies.value?.contains(panel)) panel.open = true
}

watchPostEffect(() => {
  if (caseStudies.value && route.hash) openProject(route.hash.slice(1))
})

function enlargeScreenshot(screenshot: ProjectScreenshot) {
  activeScreenshot.value = screenshot
  screenshotDialog.value?.showModal()
}
</script>

<template>
  <section class="hero portfolio-hero" aria-labelledby="portfolio-title">
    <div class="wrap">
      <p class="eyebrow">Portfolio</p>
      <h1 id="portfolio-title">Things I&rsquo;ve built.</h1>
      <p class="lede">Apps for real-world problems, games for friends, and experiments I couldn&rsquo;t leave alone.</p>
    </div>
  </section>

  <section class="section section-tint" aria-labelledby="featured-projects-title">
    <div class="wrap">
      <h2 id="featured-projects-title">Featured work</h2>
      <div class="featured-projects">
        <article v-for="project in featuredProjects" :key="project.anchor" class="card featured-project">
          <img
            :src="project.screenshot.src"
            :alt="project.screenshot.title"
            :width="project.screenshot.width"
            :height="project.screenshot.height"
            loading="lazy"
          />
          <p class="eyebrow">{{ project.category }}</p>
          <h3><RouterLink :to="{ name: 'portfolio', hash: `#${project.anchor}` }" @click="openProject(project.anchor)">{{ project.name }}</RouterLink></h3>
          <p>{{ project.synopsis }}</p>
        </article>
      </div>
      <nav class="study-index" aria-label="Project case studies">
        <strong>Case studies</strong>
        <RouterLink v-for="study in portfolioCaseStudies" :key="study.slug" :to="caseStudyLocation(study.slug)">
          {{ study.project.name }} <span aria-hidden="true">&rarr;</span>
        </RouterLink>
      </nav>
    </div>
  </section>

  <section id="case-studies" ref="caseStudies" class="section" aria-labelledby="case-studies-title">
    <div class="wrap">
      <h2 id="case-studies-title">Projects and experiments</h2>
      <div class="case-studies">
        <details v-for="project in portfolioProjects" :id="project.anchor" :key="project.name" :open="project.initiallyOpen" class="project-panel" :data-tone="project.tone">
          <summary class="project-summary">
            <span class="project-logo" aria-hidden="true">
              <svg v-if="typeof project.logo === 'string'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                <path :d="project.logo" />
              </svg>
              <img v-else :src="project.logo.src" alt="" />
            </span>
            <span class="project-heading">
              <span class="project-meta eyebrow">{{ project.category }}<span v-if="project.concept" class="concept-label">Concept</span></span>
              <strong class="project-name">{{ project.name }}</strong>
              <span class="project-synopsis">{{ project.synopsis }}</span>
            </span>
            <span class="project-toggle" aria-hidden="true"></span>
          </summary>
          <div class="project-body">
            <div>
              <h3>About the project</h3>
              <p>{{ project.description }}</p>
              <h3 class="eyebrow project-stack">{{ project.concept ? 'Proposed stack' : 'Built with' }}</h3>
              <TechLogos v-if="project.technologies" :technologies="project.technologies" />
              <p v-else class="stack-note">Technology stack not disclosed here.</p>
              <a v-if="project.url" class="project-link" :href="project.url" target="_blank" rel="noopener">
                Visit {{ project.name }} <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
            <div v-if="project.media.kind === 'screenshots'" class="project-media project-screenshots" :class="{ 'project-screenshots-portrait': project.media.layout === 'portrait' }">
              <button v-for="image in project.media.images" :key="image.src" type="button" :aria-label="`Enlarge ${project.name}: ${image.title}`" @click="enlargeScreenshot(image)">
                <img :src="image.src" alt="" :width="image.width" :height="image.height" loading="lazy" />
                <span>{{ image.title }}</span>
              </button>
            </div>
            <figure v-else class="project-media">
              <img v-if="project.media.kind === 'image'" :src="project.media.src" :alt="project.media.alt" :width="project.media.width" :height="project.media.height" loading="lazy" />
              <video v-else-if="project.media.kind === 'video'" :src="project.media.src" controls preload="none">
                <track kind="captions" :src="project.media.captions" srclang="en" label="English" />
              </video>
              <div v-else class="project-mockup">
                <p class="eyebrow">{{ project.name }}</p>
                <strong>{{ project.media.title }}</strong>
                <ul role="list">
                  <li v-for="row in project.media.rows" :key="row.label"><span>{{ row.label }}</span><span class="mockup-status">{{ row.status }}</span></li>
                </ul>
              </div>
              <figcaption>{{ project.media.kind === 'mockup' ? 'Interface concept · Sample data' : project.media.caption }}</figcaption>
            </figure>
          </div>
        </details>
      </div>
    </div>
  </section>

  <dialog ref="screenshotDialog" class="screenshot-dialog" aria-label="Enlarged screenshot" @click="screenshotDialog?.close()" @close="activeScreenshot = undefined">
    <button type="button" autofocus aria-label="Close enlarged screenshot">
      <img v-if="activeScreenshot" :src="activeScreenshot.src" :alt="activeScreenshot.title" :width="activeScreenshot.width" :height="activeScreenshot.height" />
      <span>Click anywhere or press Esc to close</span>
    </button>
  </dialog>
</template>

<style scoped>
.portfolio-hero .eyebrow { color: var(--indigo-light); }
.portfolio-hero .lede { margin-bottom: 0; }

.featured-projects { display: grid; gap: 20px; margin-top: 24px; }
@media (min-width: 800px) {
  .featured-projects { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
.featured-project img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: top;
  border-radius: 10px;
  background: var(--bg-soft);
  margin-bottom: 18px;
}
.featured-project h3 { margin-bottom: 0.4em; }
.featured-project > :last-child { margin-bottom: 0; }
.study-index { display: flex; align-items: baseline; flex-wrap: wrap; gap: 6px 24px; margin-top: 24px; }
.study-index a { padding: 8px 0; font-weight: 600; }
.case-studies { display: grid; gap: 14px; margin-top: 28px; }
.project-panel {
  --project-ink: #343e93;
  --project-wash: #e8ebff;
  --panel-padding: clamp(16px, 3vw, 28px);
  scroll-margin-top: 84px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--bg-card);
  box-shadow: 0 1px 3px rgba(26, 34, 51, 0.05);
}
.project-panel[data-tone='teal'] { --project-ink: #15594f; --project-wash: #e0f4ee; }
.project-panel[data-tone='amber'] { --project-ink: #794311; --project-wash: #fff0d9; }
.project-panel[data-tone='violet'] { --project-ink: #643683; --project-wash: #f3e8ff; }
.project-panel[open] { border-color: var(--line-strong); }
.project-summary {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: clamp(12px, 2vw, 20px);
  padding: var(--panel-padding);
  border-radius: var(--radius);
  cursor: pointer;
  list-style: none;
}
.project-summary::-webkit-details-marker { display: none; }
.project-panel[open] .project-summary { border-radius: var(--radius) var(--radius) 0 0; }
.project-panel[open] .project-summary:not(:hover) { background: #f7f7f8; }
.project-summary:hover { background: var(--indigo-soft); }
.project-summary:focus-visible { outline-offset: -3px; }
.project-logo {
  display: grid;
  place-items: center;
  width: clamp(40px, 6vw, 60px);
  aspect-ratio: 1;
  border-radius: 12px;
  overflow: hidden;
  background: var(--project-wash);
  color: var(--project-ink);
}
.project-logo svg { width: 56%; }
.project-logo img { display: block; width: 100%; height: 100%; object-fit: cover; }
.project-heading { display: grid; gap: 4px; }
.project-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 10px;
  margin: 0;
  color: var(--project-ink);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
}
.concept-label { padding: 1px 7px; border-radius: 999px; background: var(--project-wash); }
.project-name { font-size: clamp(1.15rem, 2.5vw, 1.5rem); line-height: 1.2; letter-spacing: -0.02em; }
.project-synopsis { color: var(--muted); line-height: 1.45; }
.project-toggle {
  display: grid;
  place-items: center;
  width: clamp(30px, 5vw, 40px);
  aspect-ratio: 1;
  border: 1px solid var(--line);
  border-radius: 50%;
  background: var(--bg-soft);
  color: var(--indigo);
}
.project-toggle::before, .project-toggle::after {
  content: '';
  grid-area: 1 / 1;
  width: 12px;
  height: 2px;
  border-radius: 1px;
  background: currentColor;
}
.project-toggle::after { rotate: 90deg; }
.project-panel[open] .project-toggle::after { display: none; }
.project-body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: start;
  gap: clamp(20px, 4vw, 40px);
  margin: 0 var(--panel-padding);
  padding: var(--panel-padding) 0;
}
.project-body p { color: var(--muted); }
.project-stack { font-weight: 700; }
.project-body :deep(.tech-logos) { margin-top: 0; }
.stack-note { margin-bottom: 0; }
.project-link { display: inline-block; margin-top: 16px; font-weight: 700; }
.project-media { margin: 0; }
.project-media img, .project-media video {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 10px;
  background: var(--gradient-dark);
}
.project-media figcaption { margin-top: 6px; color: var(--muted); font-size: 0.85rem; }
.project-screenshots { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.project-screenshots button {
  padding: 0;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--bg-soft);
  color: var(--text);
  font: inherit;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: zoom-in;
}
.project-screenshots:not(.project-screenshots-portrait) button:first-child { grid-column: 1 / -1; }
.project-screenshots-portrait { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(6px, 1vw, 12px); }
.project-screenshots-portrait button { display: flex; flex-direction: column; align-items: stretch; }
.project-screenshots button:hover { border-color: var(--indigo); }
.project-screenshots button span { display: block; padding: 4px 8px; }
.screenshot-dialog {
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  margin: auto;
  padding: 0;
  border: 0;
  background: transparent;
}
.screenshot-dialog::backdrop { background: rgba(11, 16, 33, 0.94); }
.screenshot-dialog button {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: 100%;
  height: 100%;
  padding: 16px;
  border: 0;
  background: transparent;
  color: white;
  font: inherit;
  cursor: zoom-out;
}
.screenshot-dialog button:focus-visible { outline-color: var(--indigo-light); outline-offset: -5px; }
.screenshot-dialog img { width: auto; height: auto; max-height: calc(100dvh - 88px); object-fit: contain; border-radius: 10px; }
.project-mockup {
  padding: clamp(10px, 3vw, 24px);
  border-radius: 10px;
  background: var(--project-wash);
}
.project-mockup .eyebrow { margin-bottom: 4px; color: var(--project-ink); font-size: 0.72rem; }
.project-mockup ul { display: grid; gap: 6px; margin: 12px 0 0; padding: 0; list-style: none; }
.project-mockup li {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 4px 8px;
  margin: 0;
  padding: 8px 10px;
  border-radius: 6px;
  background: var(--bg-card);
  font-size: 0.85rem;
}
.mockup-status { color: var(--project-ink); font-size: 0.8rem; font-weight: 700; }

@media (max-width: 700px) {
  .project-body { grid-template-columns: minmax(0, 1fr); }
  .project-summary { align-items: start; }
}
</style>
