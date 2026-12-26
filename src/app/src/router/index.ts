import { createRouter, createMemoryHistory, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { archivePageCount, archivePath } from '../blog/archive'
import { postPath, posts } from '../blog/posts'
import { portfolioCaseStudyRoutes } from './portfolioCaseStudyRoutes'

const BlogListView = () => import('../views/BlogListView.vue')
const BlogPostView = () => import('../views/BlogPostView.vue')

export const legacyRedirects = [
  { path: '/about', destination: '/#about' },
  { path: '/services', destination: '/portfolio' },
  { path: '/support', destination: '/#contact' },
  { path: '/blog/page/1', destination: '/blog' },
]

export const routes: RouteRecordRaw[] = [
  {
    path: '/', name: 'home', component: () => import('../views/HomeView.vue'),
    meta: { seo: {
      title: 'Adam Stirtan | Software Engineer in Burlington, Ontario',
      description: 'Adam Stirtan is a software engineer in Burlington, Ontario. Read his writing, explore his projects, and find his talks and workshops.',
    } },
  },
  {
    path: '/portfolio', name: 'portfolio', component: () => import('../views/PortfolioView.vue'),
    meta: { seo: {
      title: 'Software, Games & Experiments | Adam Stirtan’s Portfolio',
      description: 'Explore software projects, games, and creative coding experiments built by Burlington, Ontario software engineer Adam Stirtan.',
    } },
  },
  ...portfolioCaseStudyRoutes,
  {
    path: '/contact', name: 'contact', component: () => import('../views/ContactView.vue'),
    meta: { seo: {
      title: 'Contact Adam Stirtan',
      description: 'Send a note to Adam Stirtan about software, talks, workshops, or something you would like to build.',
    } },
  },
  ...Array.from({ length: archivePageCount }, (_, index): RouteRecordRaw => ({
    path: archivePath(index + 1),
    name: index === 0 ? 'blog' : `blog-page-${index + 1}`,
    component: BlogListView,
    meta: {
      archivePage: index + 1,
      seo: index === 0
        ? { title: 'Software & Local Tech Blog | Adam Stirtan', description: 'Read Adam Stirtan’s latest notes on software, security, and technology in Burlington and Halton.' }
        : { title: `Software & Local Tech Blog – Page ${index + 1} | Adam Stirtan`, description: `Browse page ${index + 1} of Adam Stirtan’s archive of articles on software, security, and local tech.` },
    },
  })),
  ...posts.map((post): RouteRecordRaw => ({
    path: postPath(post.slug),
    component: BlogPostView,
    props: { slug: post.slug },
    meta: { seo: {
      title: `${post.title} | Adam Stirtan`,
      description: post.excerpt,
      image: post.image,
      article: { headline: post.title, date: post.date },
    } },
  })),
  ...legacyRedirects.map(({ path, destination }): RouteRecordRaw => ({
    path,
    redirect: (to) => {
      const [target, anchor] = destination.split('#')
      return { path: target, hash: anchor ? `#${anchor}` : '', query: to.query }
    },
  })),
  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('../views/NotFoundView.vue') },
]

export function makeRouter(server = false) {
  return createRouter({
    history: server ? createMemoryHistory() : createWebHistory(),
    routes,
    scrollBehavior: server ? undefined : (to, from, savedPosition) => {
      // BlogListView scrolls and moves focus after changing archive pages.
      if (to.meta.archivePage && from.meta.archivePage) return false
      if (savedPosition) return savedPosition
      if (to.hash) {
        // Wait a tick so the target view has mounted before scrolling to it.
        return new Promise((resolve) => {
          window.setTimeout(() => {
            const target = document.getElementById(to.hash.slice(1))
            if (!target) return resolve({ top: 0 })
            const top = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0
            resolve({ el: target, top, behavior: 'smooth' })
          }, 60)
        })
      }
      return { top: 0 }
    },
  })
}
