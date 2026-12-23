<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <footer class="site-footer">
    <div class="wrap">
      <div class="footer-grid">
        <div class="footer-brand">
          <RouterLink class="logo footer-logo" to="/" aria-label="Adam Stirtan home"><span class="logo-mark">Adam Stirtan</span></RouterLink>
          <p class="muted">Adam Stirtan is a software engineer, writer, speaker, husband, and dad in Burlington, Ontario. This site is his writing, projects, and notes on building things.</p>
        </div>
        <nav class="footer-col" aria-label="Explore">
          <h3>Explore</h3>
          <RouterLink to="/">Home</RouterLink>
          <RouterLink to="/blog">Blog</RouterLink>
          <RouterLink to="/portfolio">Portfolio</RouterLink>
          <RouterLink :to="{ name: 'home', hash: '#speaking' }">Speaking</RouterLink>
          <RouterLink :to="{ name: 'home', hash: '#about' }">About</RouterLink>
          <RouterLink to="/contact">Say hello</RouterLink>
        </nav>
        <div class="footer-col">
          <h3>Say hello</h3>
          <p><a href="mailto:adamstirtan@gmail.com">adamstirtan@gmail.com</a></p>
          <p class="muted">Burlington, Ontario</p>
          <p><RouterLink class="btn btn-primary btn-small" to="/contact">Say hello</RouterLink></p>
        </div>
      </div>
      <div class="footer-bottom"><p class="muted">&copy; 2026 Adam Stirtan &middot; Burlington, Ontario</p></div>
    </div>
  </footer>
</template>
