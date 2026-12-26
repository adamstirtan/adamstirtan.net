<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { ARCHIVE_PAGE_SIZE, archivePageCount as pageCount, archivePath, parseLegacyPage } from '../blog/archive'
import { formatDate, postPath, posts } from '../blog/posts'

// Sticky site header is 64px; leave a little breathing room above the list.
const SCROLL_OFFSET = 84

const route = useRoute()
const router = useRouter()

// posts is newest first: the first article is featured on page 1 only, the
// rest fill a paginated 2-column grid, also newest first. Pages 2+ show
// only their own grid, so a page change never repeats page 1 content.
const featured = computed(() => posts[0])
const rest = computed(() => posts.slice(1))
const page = computed(() => route.meta.archivePage ?? 1)
const pagePosts = computed(() =>
  rest.value.slice((page.value - 1) * ARCHIVE_PAGE_SIZE, page.value * ARCHIVE_PAGE_SIZE),
)

const listEl = ref<HTMLElement | null>(null)
const headingEl = ref<HTMLElement | null>(null)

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
watch(
  page,
  (newPage, oldPage) => {
    if (oldPage !== undefined && newPage !== oldPage) void scrollToListTop()
  },
  { flush: 'post' },
)

// Old query links must hydrate the first archive page before moving to the
// requested page: the static host serves the same HTML for every query.
function normalizeLegacyQuery(): void {
  if (route.name !== 'blog' || route.query.page === undefined) return
  const { page: legacyPage, ...query } = route.query
  void router.replace({ path: archivePath(parseLegacyPage(legacyPage)), query, hash: route.hash })
}
onMounted(normalizeLegacyQuery)
watch(() => route.fullPath, normalizeLegacyQuery)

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
      <article v-if="featured && page === 1" class="card blog-card blog-featured" :class="{ 'has-image': featured.image }">
        <div>
          <p class="eyebrow">Latest article</p>
          <p class="blog-date">{{ formatDate(featured.date) }}</p>
          <h2>
            <RouterLink :to="postPath(featured.slug)">{{ featured.title }}</RouterLink>
          </h2>
          <p>{{ featured.excerpt }}</p>
          <RouterLink :to="postPath(featured.slug)" class="blog-read">Read the article &rarr;</RouterLink>
        </div>
        <img
          v-if="featured.image"
          :src="featured.image"
          alt=""
          class="blog-featured-image"
        />
      </article>

      <h2
        v-if="rest.length > 0"
        ref="headingEl"
        class="blog-list-heading"
        tabindex="-1"
        aria-live="polite"
      >
        {{ page === 1 ? 'More articles' : `Articles: page ${page} of ${pageCount}` }}
      </h2>

      <div v-if="rest.length > 0" id="more-articles" class="blog-grid">
        <article v-for="post in pagePosts" :key="post.slug" class="card blog-card">
          <img
            v-if="post.image"
            :src="post.image"
            :alt="`Illustrative image for: ${post.title}`"
            class="blog-card-image"
          />
          <p class="blog-date">{{ formatDate(post.date) }}</p>
          <h2>
            <RouterLink :to="postPath(post.slug)">{{ post.title }}</RouterLink>
          </h2>
          <p>{{ post.excerpt }}</p>
          <RouterLink :to="postPath(post.slug)" class="blog-read">Read the article &rarr;</RouterLink>
        </article>
      </div>

      <nav v-if="rest.length > 0" class="pagination" aria-label="Blog pages">
        <span v-if="page === 1" class="page-btn disabled" aria-disabled="true">
          &larr; Prev
        </span>
        <!-- Custom slot anchors: RouterLink would auto-add aria-current to
             same-path links (e.g. Prev), which must only mark the current page. -->
        <RouterLink
          v-else
          custom
          :to="archivePath(page - 1)"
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
          :to="archivePath(n)"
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
          :to="archivePath(page + 1)"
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
