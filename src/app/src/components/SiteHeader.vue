<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { seasonalTheme, type SeasonalTheme } from '../seasonal'
import SeasonalDecor from './SeasonalDecor.vue'

const navOpen = ref(false)
const route = useRoute()

const themes: SeasonalTheme[] = [
  'christmas', 'new-year', 'valentines', 'st-patricks', 'easter',
  'pride', 'canada-day', 'thanksgiving', 'halloween', 'remembrance',
]
// ?season=halloween previews a theme out of season.
const theme = computed<SeasonalTheme | null>(() => {
  const preview = route.query.season
  if (typeof preview === 'string') {
    // Accept spaces and underscores too: ?season=canada day works.
    const normalized = preview.toLowerCase().trim().replace(/[\s_]+/g, '-')
    if (themes.includes(normalized as SeasonalTheme)) {
      return normalized as SeasonalTheme
    }
  }
  return seasonalTheme()
})

function closeNav(): void {
  navOpen.value = false
}
</script>

<template>
  <header class="site-header">
    <div class="wrap header-inner">
      <RouterLink class="logo" to="/" aria-label="Adam Stirtan home" @click="closeNav"
        ><span class="logo-mark">Adam Stirtan</span></RouterLink
      >
      <nav class="site-nav" :class="{ open: navOpen }" aria-label="Main navigation">
        <RouterLink to="/" @click="closeNav">Home</RouterLink>
        <RouterLink to="/blog" @click="closeNav">Blog</RouterLink>
        <RouterLink to="/portfolio" @click="closeNav">Portfolio</RouterLink>
        <RouterLink :to="{ name: 'home', hash: '#speaking' }" @click="closeNav">Speaking</RouterLink>
        <RouterLink :to="{ name: 'home', hash: '#about' }" @click="closeNav">About</RouterLink>
      </nav>
      <div class="header-actions">
        <RouterLink class="btn btn-primary btn-small" to="/contact">Say hello</RouterLink>
        <button
          class="nav-toggle"
          :aria-expanded="navOpen ? 'true' : 'false'"
          aria-controls="site-nav"
          aria-label="Menu"
          @click="navOpen = !navOpen"
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
    <div v-if="theme === 'christmas'" class="nav-lights" aria-hidden="true">
      <span v-for="n in 28" :key="n" :style="`--i:${n}`"></span>
    </div>
    <SeasonalDecor v-else-if="theme" :theme="theme" />
  </header>
</template>
