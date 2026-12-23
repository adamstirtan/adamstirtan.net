<script setup lang="ts">
import { reactive, ref } from 'vue'

const topics = ['Speaking or mentoring', 'Blog or something I made', 'Software project', 'Just saying hello']
const topic = ref(topics[0]!)
const form = reactive({ name: '', email: '', message: '', website: '' })
const sending = ref(false)
const sent = ref(false)
const error = ref('')

async function submit(): Promise<void> {
  error.value = ''
  sending.value = true
  try {
    const response = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: form.name,
        business: '',
        email: form.email,
        phone: '',
        message: [`Topic: ${topic.value}`, '', form.message, '', 'Source: adamstirtan.net contact form'].join('\n'),
        website: form.website,
      }),
    })
    const body = (await response.json().catch(() => ({}))) as { message?: string }
    if (!response.ok) throw new Error(body.message ?? 'The message could not be sent. Please try again or email adamstirtan@gmail.com directly.')
    sent.value = true
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'The message could not be sent. Please try again or email adamstirtan@gmail.com directly.'
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <div class="contact-form-wrap">
    <form v-if="!sent" id="contact-form" @submit.prevent="submit">
      <input v-model="form.website" type="text" name="website" class="honeypot" tabindex="-1" autocomplete="off" aria-hidden="true" />
      <div class="field">
        <label for="name">Your name</label>
        <input id="name" v-model="form.name" type="text" autocomplete="name" required />
      </div>
      <div class="field">
        <label for="email">Email</label>
        <input id="email" v-model="form.email" type="email" autocomplete="email" required />
      </div>
      <div class="field">
        <label for="topic">Topic</label>
        <select id="topic" v-model="topic">
          <option v-for="option in topics" :key="option" :value="option">{{ option }}</option>
        </select>
      </div>
      <div class="field">
        <label for="message">Message</label>
        <textarea id="message" v-model="form.message" required placeholder="Tell me what is on your mind."></textarea>
      </div>
      <button class="btn btn-primary" type="submit" :disabled="sending">{{ sending ? 'Sending…' : 'Send' }}</button>
      <p class="form-note">I read everything that comes in and reply by email.</p>
      <p v-if="error" class="form-error" role="alert">{{ error }}</p>
    </form>
    <p v-else class="sent-banner" role="status">Thanks, I received your note. I&rsquo;ll reply by email.</p>
  </div>
</template>

<style scoped>
.field select { width:100%; background:#fff; border:1px solid var(--line-strong); border-radius:8px; color:var(--text); font:inherit; font-size:1rem; padding:11px 14px; }
.field select:focus { outline:none; border-color:var(--indigo); box-shadow:0 0 0 3px rgba(63,81,181,.25); }
</style>
