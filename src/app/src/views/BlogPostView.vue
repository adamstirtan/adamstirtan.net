<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { formatDate, getPost } from '../blog/posts'
import { renderMarkdown } from '../blog/markdown'

const props = defineProps<{ slug: string }>()
const post = computed(() => getPost(props.slug) ?? null)
const renderedBody = computed(() => (post.value ? renderMarkdown(post.value.body) : ''))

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
        <figure v-if="post.image" class="blog-hero">
          <img :src="post.image" :alt="`Illustrative image for: ${post.title}`" class="blog-hero-image" />
          <figcaption class="blog-hero-caption">Illustrative image</figcaption>
        </figure>
        <p class="eyebrow">{{ formatDate(post.date) }} &middot; Adam Stirtan</p>
        <h1>{{ post.title }}</h1>
        <p class="lede">{{ post.excerpt }}</p>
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
      </template>
      <template v-else>
        <h1>That article doesn&rsquo;t exist.</h1>
        <p>It may have moved &mdash; <RouterLink to="/blog">browse all articles</RouterLink>.</p>
      </template>
    </div>
  </section>
</template>
