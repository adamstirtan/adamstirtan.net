<script setup lang="ts">
import type { SeasonalTheme } from '../seasonal'

const props = defineProps<{ theme: SeasonalTheme }>()

const palettes: Partial<Record<SeasonalTheme, string[]>> = {
  'new-year': ['#d4a017', '#f4f6fb', '#ffb84d', '#c9d4e8'],
  valentines: ['#e63950', '#ff8fab', '#d90429', '#ffc2d1'],
  'st-patricks': ['#169b62', '#2fbf71', '#0e7a4f', '#57cc8a'],
  easter: ['#ffc8dd', '#bde0fe', '#caffbf', '#fdffb6', '#e0aaff'],
  pride: ['#e40303', '#ff8c00', '#ffed00', '#008026', '#244ee0', '#732982'],
  'canada-day': ['#d80621', '#ff4d5e', '#b3001b'],
  thanksgiving: ['#d95d39', '#e8a13a', '#a63d2f', '#7a8450'],
  halloween: ['#ff7b00', '#ff9e00', '#f97316'],
  remembrance: ['#c8102e', '#a50d26'],
}

function colour(n: number): string {
  const palette = palettes[props.theme] ?? ['#ffd681']
  return palette[(n - 1) % palette.length] ?? '#ffd681'
}
</script>

<template>
  <div class="nav-decor" :class="`nav-decor--${theme}`" aria-hidden="true">
    <span v-for="n in 28" :key="n" :style="`--i:${n}`">
      <svg viewBox="0 0 24 24" width="20" height="20">
        <!-- New Year: gold stars with confetti dots between -->
        <template v-if="theme === 'new-year'">
          <circle v-if="n % 3 === 0" cx="12" cy="12" r="3.2" :fill="colour(n)" />
          <polygon
            v-else
            points="12,2 14.6,9.2 22,9.6 16.2,14.2 18.2,21.4 12,17.2 5.8,21.4 7.8,14.2 2,9.6 9.4,9.2"
            :fill="colour(n)"
          />
        </template>
        <!-- Valentine's Day: hearts -->
        <path
          v-else-if="theme === 'valentines'"
          d="M12 20.5S3 15 3 9.8C3 6.9 5.2 5 7.7 5c1.7 0 3.3.9 4.3 2.4C13 5.9 14.6 5 16.3 5 18.8 5 21 6.9 21 9.8c0 5.2-9 10.7-9 10.7z"
          :fill="colour(n)"
        />
        <!-- St. Patrick's Day: shamrocks -->
        <template v-else-if="theme === 'st-patricks'">
          <circle cx="12" cy="7.5" r="4.6" :fill="colour(n)" />
          <circle cx="7" cy="13.5" r="4.6" :fill="colour(n)" />
          <circle cx="17" cy="13.5" r="4.6" :fill="colour(n)" />
          <path d="M12 13c0 4-1 6.5-3 9" stroke="#0e7a4f" stroke-width="1.8" fill="none" stroke-linecap="round" />
        </template>
        <!-- Easter: decorated eggs -->
        <template v-else-if="theme === 'easter'">
          <ellipse cx="12" cy="12.5" rx="7.5" ry="9.5" :fill="colour(n)" />
          <polyline points="5,12 8,9.5 11,12 14,9.5 17,12 19,10.5" stroke="#ffffff" stroke-width="1.8" fill="none" stroke-linecap="round" />
          <circle cx="9" cy="16.5" r="1.3" fill="#ffffff" />
          <circle cx="15" cy="16.5" r="1.3" fill="#ffffff" />
        </template>
        <!-- Pride: rainbow bunting pennants -->
        <polygon v-else-if="theme === 'pride'" points="4,3 20,3 12,21" :fill="colour(n)" />
        <!-- Canada Day: maple leaves -->
        <path
          v-else-if="theme === 'canada-day'"
          d="M12 1.5l1.8 4.2 3.4-2.2-1 4.3 4.3-1-2.3 3.8 3.4 1.2-4.4 2 1.2 3.4h-5.2v5.3h-2.4v-5.3H6l1.2-3.4-4.4-2 3.4-1.2L3.9 6.8l4.3 1-1-4.3 3.4 2.2z"
          :fill="colour(n)"
        />
        <!-- Thanksgiving: autumn leaves -->
        <template v-else-if="theme === 'thanksgiving'">
          <path d="M12 2c4.5 3.5 6.5 8 5.5 12.5C16.6 19 13.5 21 12 21s-4.6-2-5.5-6.5C5.5 10 7.5 5.5 12 2z" :fill="colour(n)" />
          <path d="M12 5v15" stroke="rgba(90,40,10,.55)" stroke-width="1.4" stroke-linecap="round" />
        </template>
        <!-- Halloween: jack-o'-lanterns -->
        <template v-else-if="theme === 'halloween'">
          <rect x="10.8" y="1.5" width="2.6" height="4" rx="1" fill="#386641" />
          <ellipse cx="12" cy="14" rx="9" ry="8" :fill="colour(n)" />
          <polygon points="6.5,11 9.5,11 8,14.5" fill="#2b2b2b" />
          <polygon points="14.5,11 17.5,11 16,14.5" fill="#2b2b2b" />
          <path d="M6 17l2.5 2L11 17l2.5 2L16 17l2 1.6c-1.2 2-3.4 3-6 3s-4.8-1-6-3z" fill="#2b2b2b" />
        </template>
        <!-- Remembrance Day: poppies -->
        <template v-else-if="theme === 'remembrance'">
          <circle cx="8" cy="9" r="5" :fill="colour(n)" />
          <circle cx="16" cy="9" r="5" :fill="colour(n)" />
          <circle cx="8" cy="16" r="5" :fill="colour(n)" />
          <circle cx="16" cy="16" r="5" :fill="colour(n)" />
          <circle cx="12" cy="12.5" r="3" fill="#1a1a1a" />
        </template>
      </svg>
    </span>
  </div>
</template>
