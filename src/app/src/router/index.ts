import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import PortfolioView from '../views/PortfolioView.vue'
import ContactView from '../views/ContactView.vue'
import BlogListView from '../views/BlogListView.vue'
import BlogPostView from '../views/BlogPostView.vue'
import { portfolioCaseStudyRoutes } from './portfolioCaseStudyRoutes'

const routes: RouteRecordRaw[] = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/about', redirect: { name: 'home', hash: '#about' } },
  { path: '/services', redirect: { name: 'portfolio', hash: '' } },
  { path: '/portfolio', name: 'portfolio', component: PortfolioView },
  ...portfolioCaseStudyRoutes,
  { path: '/support', redirect: { name: 'home', hash: '#contact' } },
  { path: '/contact', name: 'contact', component: ContactView },
  { path: '/blog', name: 'blog', component: BlogListView },
  { path: '/blog/:slug', name: 'blog-post', component: BlogPostView, props: true },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // Blog pagination changes only the ?page= query on the same route;
    // BlogListView scrolls to the top of the list itself after rendering.
    if (to.name === 'blog' && from.name === 'blog') return false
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
