<script setup lang="ts">
import { RouterLink } from 'vue-router'
import HeroSection from '../components/HeroSection.vue'
import ContactSection from '../components/ContactSection.vue'
import { posts, formatDate } from '../blog/posts'

const latest = posts.slice(0, 3)
const interests = [
  { title: 'Building with AI', text: 'Local models, agents, and practical experiments. I like finding out what the tools can really do by making something with them.', to: '/blog' },
  { title: 'Self-hosting and home lab', text: 'A rack at home, services I run myself, and the small automations that make family life a little smoother.', to: '/portfolio' },
  { title: 'Teaching and mentoring', text: 'Workshops, hackathons, and helping students build their first real thing. This part never gets old.', to: '/#speaking' },
  { title: 'Games and creative code', text: 'Retro games, shaders, particle swarms, party apps, and code that exists because it is fun.', to: '/portfolio' },
]
const talks = [
  { event: 'MathHacks', year: '2026', role: 'Speaker, mentor, and judge', text: 'A neural networks talk, from a single perceptron to multilayer networks and beyond, plus a day of mentoring teams.', href: 'https://www.linkedin.com/company/classzoo' },
  { event: 'RythmHacks', year: '2025', role: 'Workshop leader', text: 'Music as data: treating songs as structured information you can explore, transform, and build with.', href: 'https://www.startupnetworks.co.uk/links/link/28313-rythmhacks-2025/' },
  { event: 'HammerHacks', year: '2024', role: 'Guest speaker and judge', text: 'An intro to app development session where students built a mobile whack-a-mole game, then judging the finished projects.', href: 'https://www.hwcdsb.ca/cms/One.aspx?portalId=370250&pageId=753721' },
]
const made = [
  { title: 'Norgard Restoration platform', text: 'Job intake, signatures, and team alerts connected into one calm workflow for a restoration crew.', to: '/portfolio#stories' },
  { title: 'DojoBeats', text: 'An always-on music player for taekwondo drills, built for a gym iPad and real classes.', to: '/portfolio' },
  { title: 'CodeStage and party games', text: 'Lyric-synced code performances, Christmas party games, photo booths, and other joyful software.', to: '/portfolio' },
]
const history = [
  ['Meta', 'Lead software engineer', '2017 to 2022'],
  ['Paper', 'Software development manager and senior engineer', '2022 to 2023'],
  ['Fern', 'Architect and lead engineer', '2014 to 2017'],
  ['Geotab', 'Senior software engineer', '2013 to 2014'],
  ['RBC and WhereSafe', 'Earlier software roles', ''],
  ['Brock University', 'MSc Computer Science, particle swarm optimization thesis. BSc Computer Science. Teaching assistant and guest lecturer.', ''],
]
</script>

<template>
  <HeroSection />

  <section class="section" id="into" aria-labelledby="into-title">
    <div class="wrap">
      <p class="eyebrow">What I&rsquo;m into</p>
      <h2 id="into-title">Curious about a lot of things.</h2>
      <div class="grid-2 interest-grid">
        <article v-for="item in interests" :key="item.title" class="card">
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
          <RouterLink class="section-more" :to="item.to">Explore <span aria-hidden="true">&rarr;</span></RouterLink>
        </article>
      </div>
    </div>
  </section>

  <section class="section section-tint" id="speaking" aria-labelledby="speaking-title">
    <div class="wrap">
      <p class="eyebrow">Speaking and mentoring</p>
      <h2 id="speaking-title">I like helping students build their first real thing.</h2>
      <p class="section-intro">Over the past two years I have spoken, run workshops, mentored, and judged at student hackathons. The energy in those rooms is hard to beat.</p>
      <div class="grid-3">
        <article v-for="talk in talks" :key="talk.event" class="card talk-card">
          <p class="eyebrow">{{ talk.year }} &middot; {{ talk.role }}</p>
          <h3>{{ talk.event }}</h3>
          <p>{{ talk.text }}</p>
          <a class="section-more" :href="talk.href" target="_blank" rel="noopener">Event link <span aria-hidden="true">&rarr;</span></a>
        </article>
      </div>
      <p class="topics"><strong>Topics I enjoy:</strong> intro to app development, neural networks without the math fog, music as data, building with AI tools, careers in software, and making games to learn code.</p>
      <RouterLink class="section-more" to="/contact">Inviting me to speak or mentor? Say hello <span aria-hidden="true">&rarr;</span></RouterLink>
    </div>
  </section>

  <section class="section" id="writing" aria-labelledby="writing-title">
    <div class="wrap">
      <p class="eyebrow">Latest writing</p>
      <h2 id="writing-title">Notes from the workbench.</h2>
      <div class="grid-3">
        <article v-for="post in latest" :key="post.slug" class="card post-card">
          <img v-if="post.image" :src="post.image" alt="" loading="lazy" />
          <p class="eyebrow">{{ formatDate(post.date) }}</p>
          <h3><RouterLink :to="`/blog/${post.slug}`">{{ post.title }}</RouterLink></h3>
          <p>{{ post.excerpt }}</p>
        </article>
      </div>
      <RouterLink class="section-more" to="/blog">Read the blog <span aria-hidden="true">&rarr;</span></RouterLink>
    </div>
  </section>

  <section class="section section-tint" id="made" aria-labelledby="made-title">
    <div class="wrap">
      <p class="eyebrow">Things I&rsquo;ve made</p>
      <h2 id="made-title">Work, play, and everything between.</h2>
      <div class="grid-3">
        <article v-for="item in made" :key="item.title" class="card">
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
          <RouterLink class="section-more" :to="item.to">See it <span aria-hidden="true">&rarr;</span></RouterLink>
        </article>
      </div>
    </div>
  </section>

  <section class="section" id="about" aria-labelledby="about-title">
    <div class="wrap home-split">
      <div>
        <p class="eyebrow">About Adam</p>
        <h2 id="about-title">Software engineer, husband, and dad.</h2>
        <p class="section-intro">I live in Burlington, Ontario. A lot of what I build starts as something my family or friends will actually use. Away from the keyboard I am into Halo, Gran Turismo, retro games, guitar, and fixing or building things in the workshop.</p>
        <p class="section-intro">Fun fact, kept with pride: I may be the world&rsquo;s best Super Mario Bros. 35 player. The title is unofficial, fiercely defended, and absolutely not up for debate at family gatherings.</p>
      </div>
      <div>
        <h3 class="eyebrow">Where I&rsquo;ve worked and studied</h3>
        <ul class="history">
          <li v-for="row in history" :key="row[0]">
            <strong>{{ row[0] }}</strong>
            <span>{{ row[1] }}</span>
            <span v-if="row[2]" class="muted">{{ row[2] }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>

  <ContactSection />
</template>

<style scoped>
.interest-grid { margin-top: 2em; }
.talk-card .eyebrow, .post-card .eyebrow { margin-bottom: .6em; }
.topics { max-width: 760px; margin-top: 2em; color: var(--muted); }
.post-card img { display:block; width:100%; aspect-ratio:3/1; object-fit:cover; border-radius:10px; margin-bottom:18px; background:var(--gradient-dark); }
.post-card h3 a { color: inherit; }
.history { list-style:none; padding:0; margin:1em 0 0; display:grid; gap:14px; }
.history li { display:grid; gap:2px; padding-bottom:14px; border-bottom:1px solid var(--line); }
.history span { color:var(--muted); }
@media (max-width: 820px) { .grid-3, .grid-2 { grid-template-columns: 1fr; } }
</style>
