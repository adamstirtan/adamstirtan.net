<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

const navOpen = ref(false)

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
        <RouterLink to="/portfolio" @click="closeNav">Portfolio</RouterLink>
        <RouterLink to="/blog" @click="closeNav">Blog</RouterLink>
      </nav>
      <div class="header-actions">
        <RouterLink class="btn btn-primary btn-small" to="/contact">Contact</RouterLink>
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
    <div class="nav-lights" aria-hidden="true">
      <span v-for="n in 28" :key="n" :style="`--i:${n}`"></span>
    </div>
  </header>
</template>
