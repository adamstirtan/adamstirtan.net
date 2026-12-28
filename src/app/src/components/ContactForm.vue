<script setup lang="ts">
import { computed, reactive, ref } from 'vue'

const stamps = [
  { emoji: '👋', label: 'wave' },
  { emoji: '💡', label: 'light bulb' },
  { emoji: '🐛', label: 'bug' },
  { emoji: '🎮', label: 'game controller' },
  { emoji: '☕', label: 'coffee' },
  { emoji: '🚀', label: 'rocket' },
  { emoji: '❤️', label: 'heart' },
  { emoji: '🤔', label: 'thinking face' },
]

const sendFailure = 'The message could not be sent. Please try again.'
const messageLimit = 5000

const form = reactive({
  name: '',
  email: '',
  message: '',
  website: '',
})

const stamp = ref('')
const sending = ref(false)
const sent = ref(false)
const error = ref('')

const stampPrefix = computed(() => stamp.value ? `Stamp: ${stamp.value}\n\n` : '')
const messageMaxLength = computed(() => messageLimit - stampPrefix.value.length)

function toggleStamp(emoji: string): void {
  stamp.value = stamp.value === emoji ? '' : emoji
}

async function submit(): Promise<void> {
  if (sending.value) return
  error.value = ''

  const message = form.message.trim()
  if (!message) {
    error.value = 'Enter a message before sending.'
    return
  }
  if (message.length > messageMaxLength.value) {
    error.value = `Keep your message to ${messageMaxLength.value} characters or fewer.`
    return
  }

  sending.value = true
  try {
    const response = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        message: stampPrefix.value + message,
        website: form.website,
      }),
    })
    const body = (await response.json().catch(() => ({}))) as { message?: string }
    if (!response.ok) {
      throw new Error(
        response.status >= 500 ? sendFailure : (body.message ?? sendFailure),
      )
    }
    sent.value = true
  } catch (e) {
    error.value =
      e instanceof Error
        ? e.message
        : sendFailure
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <div class="contact-form-wrap">
    <form v-if="!sent" id="contact-form" @submit.prevent="submit">
      <input
        v-model="form.website"
        type="text"
        name="website"
        class="honeypot"
        tabindex="-1"
        autocomplete="off"
        aria-hidden="true"
      />

      <div class="contact-fields">
        <div class="field">
          <label for="name">Your name</label>
          <input id="name" v-model="form.name" type="text" autocomplete="name" maxlength="200" required />
        </div>
        <div class="field">
          <label for="email">Email</label>
          <input id="email" v-model="form.email" type="email" autocomplete="email" maxlength="320" required />
        </div>
      </div>
      <div class="field">
        <label for="message">Message</label>
        <textarea id="message" v-model="form.message" :maxlength="messageMaxLength" rows="5" required></textarea>
      </div>
      <div class="field stamp-field">
        <span class="stamp-label" id="stamp-label">Stamp it <span class="optional">(optional)</span></span>
        <div class="stamp-row" role="group" aria-labelledby="stamp-label">
          <button
            v-for="option in stamps"
            :key="option.emoji"
            type="button"
            class="stamp-btn"
            :class="{ 'stamp-selected': stamp === option.emoji }"
            :aria-pressed="stamp === option.emoji"
            :aria-label="`Stamp with ${option.label}`"
            @click="toggleStamp(option.emoji)"
          >
            <span aria-hidden="true">{{ option.emoji }}</span>
          </button>
        </div>
      </div>
      <button class="btn btn-primary" type="submit" :disabled="sending">
        {{ sending ? 'Sending…' : 'Send message' }}
      </button>
      <p v-if="error" class="form-error" role="alert">{{ error }}</p>
    </form>

    <p v-else class="sent-banner" role="status">
      Thanks for getting in touch. I&rsquo;ll get back to you by email.
    </p>
  </div>
</template>
