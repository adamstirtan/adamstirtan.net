<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { blogTopics, getBlogTopic } from '../blog/discovery'
import { formatDate, posts } from '../blog/posts'

const PAGE_SIZE = 6
// Sticky site header is 64px; leave a little breathing room above the list.
const SCROLL_OFFSET = 84

const route = useRoute()
const router = useRouter()

// The initial archive HTML is unfiltered; activate URL filters after hydration.
const mounted = ref(false)
const topic = computed(() => mounted.value ? getBlogTopic(route.query.topic) : undefined)
const featured = computed(() => topic.value ? undefined : posts[0])
const rest = computed(() => {
  const selected = topic.value
  return selected ? posts.filter(post => selected.slugs.includes(post.slug)) : posts.slice(1)
})
const pageCount = computed(() => Math.max(1, Math.ceil(rest.value.length / PAGE_SIZE)))

function parsePage(raw: unknown): number {
  const n = Number(Array.isArray(raw) ? raw[0] : raw)
  if (!Number.isFinite(n)) return 1
  return Math.min(Math.max(1, Math.trunc(n)), pageCount.value)
}

// The URL query is the source of truth for the page, so direct links and
// browser back/forward land on the right page.
const page = computed(() => parsePage(!mounted.value && route.query.topic !== undefined ? undefined : route.query.page))
const pagePosts = computed(() =>
  rest.value.slice((page.value - 1) * PAGE_SIZE, page.value * PAGE_SIZE),
)

const listEl = ref<HTMLElement | null>(null)
const headingEl = ref<HTMLElement | null>(null)

function pageQuery(n: number): Record<string, string> {
  return {
    ...(topic.value ? { topic: topic.value.id } : {}),
    ...(n > 1 ? { page: String(n) } : {}),
  }
}

async function scrollToListTop(): Promise<void> {
  await nextTick()
  const el = listEl.value
  if (!el) return
  const top = el.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: Math.max(0, top), behavior: reduced ? 'auto' : 'smooth' })
  // Move focus to the list heading so keyboard and screen-reader users
  // start at the new page of articles, not the pagination controls.
  headingEl.value?.focus({ preventScroll: true })
}

// Scroll after the new page has rendered (flush: 'post'), including when
// the change comes from browser back/forward. The router's scrollBehavior
// leaves same-route blog page changes to this component.
watch([page, topic], ([newPage, newTopic], [oldPage, oldTopic]) => {
  if (newTopic === oldTopic && newPage !== oldPage) void scrollToListTop()
}, { flush: 'post' })

// Normalize invalid or out-of-range ?page= values in the URL (e.g.
// ?page=abc, ?page=99, ?page=1) without adding a history entry.
function normalizeQuery(): void {
  if (!mounted.value || route.name !== 'blog') return
  const raw = route.query.page
  const rawTopic = route.query.topic
  const canonical = page.value <= 1 ? undefined : String(page.value)
  if (raw !== canonical || rawTopic !== topic.value?.id) {
    void router.replace({
      name: 'blog',
      query: { ...route.query, topic: topic.value?.id, page: canonical },
      hash: route.hash,
    })
  }
}
onMounted(() => {
  mounted.value = true
  normalizeQuery()
})
watch(() => [route.query.page, route.query.topic], normalizeQuery)

function onPageLink(
  n: number,
  event: MouseEvent,
  navigate: (event: MouseEvent) => void,
): void {
  // Clicking the current page link does not change the route; still give
  // the expected scroll-to-top feedback.
  if (n === page.value) {
    event.preventDefault()
    void scrollToListTop()
  } else {
    navigate(event)
  }
}
</script>

<template>
  <header class="section blog-index-intro">
    <div class="wrap">
      <p class="eyebrow">Writing</p>
      <h1>Notes on software and local tech.</h1>
      <p class="section-intro">Short notes from me on software, security, Halton tech, and the practical details behind the headlines.</p>
    </div>
  </header>

  <section ref="listEl" class="section section-tint" aria-label="Blog articles">
    <div class="wrap">
      <nav class="blog-topics" aria-label="Browse by topic">
        <RouterLink custom :to="{ name: 'blog' }" v-slot="{ href, navigate }">
          <a :href="href" :aria-current="!topic ? 'true' : undefined" @click="navigate">All topics</a>
        </RouterLink>
        <RouterLink
          v-for="item in blogTopics" :key="item.id" custom
          :to="{ name: 'blog', query: { topic: item.id } }" v-slot="{ href, navigate }"
        >
          <a :href="href" :aria-current="topic?.id === item.id ? 'true' : undefined" @click="navigate">{{ item.label }}</a>
        </RouterLink>
      </nav>

      <article v-if="featured && page === 1" class="card blog-card blog-featured" :class="{ 'has-image': featured.image }">
        <div>
          <p class="eyebrow">Latest article</p>
          <p class="blog-date">{{ formatDate(featured.date) }}</p>
          <h2>
            <RouterLink :to="`/blog/${featured.slug}`">{{ featured.title }}</RouterLink>
          </h2>
          <p>{{ featured.excerpt }}</p>
          <RouterLink :to="`/blog/${featured.slug}`" class="blog-read">Read the article &rarr;</RouterLink>
        </div>
        <img
          v-if="featured.image"
          :src="featured.image"
          alt=""
          class="blog-featured-image"
        />
      </article>

      <h2
        v-if="rest.length > 0 || topic"
        ref="headingEl"
        class="blog-list-heading"
        tabindex="-1"
        aria-live="polite"
      >
        {{ page === 1 ? (topic?.label ?? 'More articles') : `${topic?.label ?? 'Articles'}: page ${page} of ${pageCount}` }}
      </h2>

      <div v-if="rest.length > 0" id="more-articles" class="blog-grid">
        <article v-for="post in pagePosts" :key="post.slug" class="card blog-card">
          <img
            v-if="post.image"
            :src="post.image"
            alt=""
            class="blog-card-image"
            loading="lazy"
            decoding="async"
          />
          <p class="blog-date">{{ formatDate(post.date) }}</p>
          <h2>
            <RouterLink :to="`/blog/${post.slug}`">{{ post.title }}</RouterLink>
          </h2>
          <p>{{ post.excerpt }}</p>
          <RouterLink :to="`/blog/${post.slug}`" class="blog-read">Read the article &rarr;</RouterLink>
        </article>
      </div>
      <p v-else-if="topic">No published articles in this topic yet.</p>

      <nav v-if="pageCount > 1" class="pagination" aria-label="Blog pages">
        <span v-if="page === 1" class="page-btn disabled" aria-disabled="true">
          &larr; Prev
        </span>
        <!-- Custom slot anchors: RouterLink would auto-add aria-current to
             same-path links (e.g. Prev), which must only mark the current page. -->
        <RouterLink
          v-else
          custom
          :to="{ name: 'blog', query: pageQuery(page - 1) }"
          v-slot="{ href, navigate }"
        >
          <a class="page-btn" :href="href" aria-label="Previous page" @click="navigate">
            &larr; Prev
          </a>
        </RouterLink>
        <RouterLink
          v-for="n in pageCount"
          :key="n"
          custom
          :to="{ name: 'blog', query: pageQuery(n) }"
          v-slot="{ href, navigate }"
        >
          <a
            class="page-btn"
            :class="{ active: n === page }"
            :href="href"
            :aria-current="n === page ? 'page' : undefined"
            :aria-label="`Page ${n}`"
            @click="onPageLink(n, $event, navigate)"
          >
            {{ n }}
          </a>
        </RouterLink>
        <span v-if="page === pageCount" class="page-btn disabled" aria-disabled="true">
          Next &rarr;
        </span>
        <RouterLink
          v-else
          custom
          :to="{ name: 'blog', query: pageQuery(page + 1) }"
          v-slot="{ href, navigate }"
        >
          <a class="page-btn" :href="href" aria-label="Next page" @click="navigate">
            Next &rarr;
          </a>
        </RouterLink>
      </nav>
    </div>
  </section>
</template>

<style scoped>
.blog-topics { display: flex; flex-wrap: wrap; gap: 6px 16px; margin-bottom: 24px; border-bottom: 1px solid var(--line-strong); }
.blog-topics a { display: inline-flex; align-items: center; min-height: 44px; padding: 0 4px; border-bottom: 2px solid transparent; font-weight: 600; }
.blog-topics a[aria-current] { color: var(--text); border-color: var(--indigo); }
.blog-topics + .blog-list-heading { margin-top: 0; }
</style>
