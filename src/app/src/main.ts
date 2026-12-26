import { createApp, createSSRApp } from 'vue'
import App from './App.vue'
import { makeRouter } from './router'
import { htmlPath, pageHead } from './seo'
import './style.css'

const root = document.querySelector<HTMLElement>('#app')!
const prerendered = root.dataset.prerendered
if (prerendered && location.pathname === htmlPath(prerendered)) {
  history.replaceState(history.state, '', `${prerendered}${location.search}${location.hash}`)
}
const router = makeRouter()
const app = (prerendered ? createSSRApp : createApp)(App)

router.afterEach((to, _from, failure) => {
  if (failure) return
  const template = document.createElement('template')
  template.innerHTML = pageHead(to)
  document.head.querySelectorAll('[data-seo]').forEach((element) => element.remove())
  document.head.append(template.content)
})

app.use(router)
void router.isReady().then(() => app.mount(root))
