<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SiteBrand from './SiteBrand.vue'
</script>

<template>
  <footer class="site-footer">
    <div class="wrap">
      <div class="footer-grid">
        <div class="footer-brand">
          <SiteBrand class="footer-logo" />
          <p class="muted">Software engineer, husband, and dad in Burlington, Ontario. This is where I share what I write and make.</p>
        </div>
        <nav class="footer-col" aria-label="Explore">
          <h3>Explore</h3>
          <RouterLink to="/">Home</RouterLink>
          <RouterLink to="/portfolio">Portfolio</RouterLink>
          <RouterLink to="/blog">Blog</RouterLink>
        </nav>
        <div class="footer-col">
          <h3>Get in touch</h3>
          <p><RouterLink class="btn btn-primary btn-small" to="/contact">Contact</RouterLink></p>
        </div>
      </div>
      <div class="footer-bottom">
        <p class="muted">&copy; 2026 Adam Stirtan &middot; Burlington, Ontario</p>
      </div>
    </div>
  </footer>
</template>
