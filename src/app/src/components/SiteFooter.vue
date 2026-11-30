<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <footer class="site-footer">
    <div class="wrap">
      <div class="footer-grid">
        <div class="footer-brand">
          <RouterLink class="logo footer-logo" to="/" aria-label="Adam Stirtan home"
            ><span class="logo-mark">Adam Stirtan</span></RouterLink
          >
          <p class="muted">Software that makes work simpler.</p>
          <p class="muted">Adam Stirtan is a software engineer in Burlington, Ontario. This is his portfolio, writing, and a place to start a project with him.</p>
        </div>
        <nav class="footer-col" aria-label="Explore">
          <h3>Explore</h3>
          <RouterLink to="/">Home</RouterLink>
          <RouterLink to="/portfolio">Portfolio</RouterLink>
          <RouterLink to="/blog">Blog</RouterLink>
          <RouterLink to="/contact">Contact</RouterLink>
        </nav>
        <nav class="footer-col" aria-label="Work with me">
          <h3>Work with me</h3>
          <RouterLink to="/portfolio">Selected work</RouterLink>
          <RouterLink to="/portfolio#integration-demo">Try the integrations demo</RouterLink>
        </nav>
        <div class="footer-col">
          <h3>Get in touch</h3>
          <p><a href="tel:+13657781337">(365) 778-1337</a></p>
          <p><a href="mailto:adamstirtan@gmail.com">adamstirtan@gmail.com</a></p>
          <p class="muted">Burlington, Ontario<br />Serving the GTA and beyond, in person and remote.</p>
          <p><RouterLink class="btn btn-primary btn-small" to="/contact">Start a project</RouterLink></p>
        </div>
      </div>
      <div class="footer-bottom">
        <p class="muted">&copy; 2026 Adam Stirtan &middot; Burlington, Ontario</p>
      </div>
    </div>
  </footer>
</template>
