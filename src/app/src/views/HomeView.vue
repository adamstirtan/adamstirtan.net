<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { formatDate, posts } from '../blog/posts'
import HeroSection from '../components/HeroSection.vue'
import AboutSection from '../components/AboutSection.vue'
import ContactSection from '../components/ContactSection.vue'
import { portfolioProjects } from './portfolioProjects'

const interests = [
  { name: 'AI and local models', description: 'Building with AI and finding out what I can run on my own hardware.' },
  { name: 'Self-hosting and home lab', description: 'Running small apps and experiments on my home server.' },
  { name: 'Teaching and mentoring', description: 'Helping people get from their first idea to something they can show.' },
  { name: 'Games and creative code', description: 'Making multiplayer games, pixel art experiments, and other excuses to write code.' },
]

const talks = [
  { event: 'MathHacks', year: 2026, url: 'https://mathhacks.ca/', description: 'Gave a talk on neural networks and helped out as a mentor and judge.' },
  { event: 'RythmHacks', year: 2025, url: 'https://luma.com/20gpf35o', description: 'Ran a workshop on representing music as data.' },
  { event: 'HammerHacks', year: 2024, url: 'https://www.hwcdsb.ca/news/2024-2025/hammer_hacks_empowers_hamilton_youth_in_s_t_e_m', description: 'Guest speaker on getting started with app development, and a judge.' },
]

const latestPosts = posts.slice(0, 3)
const favouriteBuilds = portfolioProjects.filter(
  (project) => project.anchor === 'classzoo' || project.anchor === 'nes-championship' || project.anchor === 'shader-loop-evolver',
)
</script>

<template>
  <HeroSection />

  <section class="section" aria-labelledby="interests-title">
    <div class="wrap home-split">
      <h2 id="interests-title">What I&rsquo;m into</h2>
      <dl class="interests">
        <div v-for="interest in interests" :key="interest.name">
          <dt>{{ interest.name }}</dt>
          <dd>{{ interest.description }}</dd>
        </div>
      </dl>
    </div>
  </section>

  <section class="section section-tint" aria-labelledby="speaking-title">
    <div class="wrap home-split">
      <div>
        <h2 id="speaking-title">Speaking and mentoring</h2>
        <p class="section-intro">I like talking about getting started with app development, making music and games with code, and how neural networks work.</p>
        <RouterLink :to="{ name: 'contact' }">Get in touch about a talk or workshop</RouterLink>
      </div>
      <ul class="editorial-list" role="list">
        <li v-for="talk in talks" :key="talk.event">
          <article>
            <p class="row-meta">{{ talk.year }}</p>
            <h3><a :href="talk.url">{{ talk.event }}</a></h3>
            <p>{{ talk.description }}</p>
          </article>
        </li>
      </ul>
    </div>
  </section>

  <section class="section" aria-labelledby="writing-title">
    <div class="wrap home-split">
      <div>
        <h2 id="writing-title">Latest writing</h2>
        <RouterLink :to="{ name: 'blog' }">All posts <span aria-hidden="true">&rarr;</span></RouterLink>
      </div>
      <ul class="editorial-list" role="list">
        <li v-for="post in latestPosts" :key="post.slug">
          <article>
            <p class="row-meta"><time :datetime="post.date">{{ formatDate(post.date) }}</time></p>
            <h3><RouterLink :to="{ name: 'blog-post', params: { slug: post.slug } }">{{ post.title }}</RouterLink></h3>
          </article>
        </li>
      </ul>
    </div>
  </section>

  <section class="section section-tint" aria-labelledby="builds-title">
    <div class="wrap">
      <h2 id="builds-title">Things I&rsquo;ve made</h2>
      <p class="section-intro">A few favourites from work and play.</p>
      <ul class="build-list" role="list">
        <li v-for="project in favouriteBuilds" :key="project.anchor">
          <img v-if="typeof project.logo !== 'string'" :src="project.logo.src" width="64" height="64" alt="" loading="lazy" />
          <h3><RouterLink :to="{ name: 'portfolio', hash: `#${project.anchor}` }">{{ project.name }}</RouterLink></h3>
          <p>{{ project.synopsis }}</p>
        </li>
      </ul>
      <RouterLink :to="{ name: 'portfolio' }">See the full portfolio <span aria-hidden="true">&rarr;</span></RouterLink>
    </div>
  </section>

  <AboutSection />
  <ContactSection />
</template>

<style scoped>
.interests { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; margin: 0; }
.interests dt { color: var(--text); font-weight: 700; }
.interests dd { margin: 4px 0 0; }
.editorial-list, .build-list { margin: 0; padding: 0; list-style: none; }
.editorial-list li { padding: 16px 0; border-top: 1px solid var(--line); }
.editorial-list li:last-child { border-bottom: 1px solid var(--line); }
.editorial-list h3, .build-list h3 { margin: 0 0 4px; }
.editorial-list p, .build-list p { margin: 0; }
.editorial-list .row-meta { margin-bottom: 4px; color: var(--muted); font-size: 0.88rem; }
.build-list { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; margin: 26px 0; }
.build-list img { display: block; width: 64px; height: 64px; margin-bottom: 12px; border-radius: 12px; }
@media (max-width: 600px) {
  .interests, .build-list { grid-template-columns: minmax(0, 1fr); }
}
</style>
