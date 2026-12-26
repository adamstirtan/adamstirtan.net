<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { getRelatedPosts } from '../blog/discovery'
import { formatDate, getPost } from '../blog/posts'
import { renderMarkdown } from '../blog/markdown'
import { caseStudyLocation, portfolioCaseStudies } from './portfolioCaseStudies'

const props = defineProps<{ slug: string }>()
const post = computed(() => getPost(props.slug) ?? null)
const renderedBody = computed(() => (post.value ? renderMarkdown(post.value.body) : ''))
const relatedPosts = computed(() => getRelatedPosts(props.slug))
const relatedStudy = computed(() => portfolioCaseStudies.find(study => study.article === props.slug))

async function copyCode(event: MouseEvent): Promise<void> {
  const button = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-copy-code]')
  if (!button) return
  const code = button.closest('.code-terminal')?.querySelector('code')?.textContent ?? ''
  if (!code) return
  await navigator.clipboard.writeText(code)
  const original = button.textContent
  button.textContent = 'Copied'
  window.setTimeout(() => {
    button.textContent = original
  }, 1600)
}
</script>

<template>
  <section class="section">
    <div class="wrap blog-wrap">
      <template v-if="post">
        <p><RouterLink to="/blog" class="blog-back">&larr; All articles</RouterLink></p>
        <p class="eyebrow">{{ formatDate(post.date) }} &middot; Adam Stirtan</p>
        <h1>{{ post.title }}</h1>
        <p class="lede">{{ post.excerpt }}</p>
        <figure v-if="post.image" class="blog-hero">
          <img :src="post.image" alt="" class="blog-hero-image" />
          <figcaption class="blog-hero-caption">Illustrative image</figcaption>
        </figure>
        <!-- eslint-disable-next-line vue/no-v-html -->
        <div class="blog-body" @click="copyCode" v-html="renderedBody"></div>
        <aside v-if="post.sources && post.sources.length" class="blog-sources">
          <h2>Sources</h2>
          <ul>
            <li v-for="source in post.sources" :key="source.label">
              <a v-if="source.url" :href="source.url" target="_blank" rel="noopener">{{ source.label }}</a>
              <span v-else>{{ source.label }}</span>
            </li>
          </ul>
        </aside>
        <aside v-if="relatedPosts.length || relatedStudy" class="blog-related" aria-labelledby="related-title">
          <h2 id="related-title">Related reading and projects</h2>
          <ul>
            <li v-if="relatedStudy">
              <RouterLink :to="caseStudyLocation(relatedStudy.slug)">{{ relatedStudy.project.name }} case study</RouterLink>
            </li>
            <li v-for="related in relatedPosts" :key="related.slug">
              <RouterLink :to="`/blog/${related.slug}`">{{ related.title }}</RouterLink>
            </li>
          </ul>
        </aside>
      </template>

      <style scoped>
      .blog-related { margin-top: 2em; padding-top: 1.5em; border-top: 1px solid var(--line); }
      .blog-related h2 { font-size: 1.25rem; margin-bottom: .75em; }
      .blog-related ul { padding-left: 1.25em; }
      .blog-related li + li { margin-top: .5em; }
      </style>
      <template v-else>
        <h1>That article doesn&rsquo;t exist.</h1>
        <p>It may have moved &mdash; <RouterLink to="/blog">browse all articles</RouterLink>.</p>
      </template>
    </div>
  </section>
</template>
