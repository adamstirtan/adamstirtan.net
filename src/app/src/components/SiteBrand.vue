<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <RouterLink class="site-brand" to="/" aria-label="Adam Stirtan home">Adam Stirtan</RouterLink>
</template>

<style scoped>
@font-face {
  font-family: Caveat;
  src: url('/fonts/caveat-latin-600.woff2') format('woff2');
  font-weight: 600;
  font-display: swap;
}

.site-brand {
  position: relative;
  isolation: isolate;
  display: inline-block;
  flex-shrink: 0;
  padding-inline: 0.16em;
  color: var(--text);
  font-family: Caveat, var(--font-body);
  font-size: var(--brand-size, 1.875rem);
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
}
.site-brand:hover { text-decoration: none; }
.site-brand::before {
  content: "";
  position: absolute;
  z-index: -1;
  inset: 0.03em -0.06em 0.02em;
  background:
    repeating-linear-gradient(1deg, transparent 0 3px, rgb(153 177 0 / 11%) 3px 4px, transparent 4px 7px),
    linear-gradient(92deg, #e5f536, #f4ff61 18%, #efff4e 72%, #f8ff8e);
  clip-path: polygon(1% 5%, 11% 2%, 38% 4%, 67% 1%, 90% 5%, 98% 3%, 100% 22%, 99% 37%,
    100% 55%, 99% 77%, 98% 92%, 91% 95%, 74% 96%, 59% 94%, 37% 98%, 15% 96%, 2% 100%, 0 82%, 1% 57%, 0 32%);
  transform: rotate(-1.5deg);
}
</style>
