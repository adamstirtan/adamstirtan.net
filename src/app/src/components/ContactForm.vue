<script setup lang="ts">
import { computed, reactive, ref } from 'vue'

const topics = [
  'Speaking or workshops',
  'Mentoring',
  'Something I wrote',
  'Something I made',
  'Something else',
]

const sendFailure = 'The message could not be sent. Please try again.'
const messageLimit = 5000

const form = reactive({
  name: '',
  email: '',
  topic: '',
  message: '',
  website: '',
})

const sending = ref(false)
const sent = ref(false)
const error = ref('')

const topicPrefix = computed(() => form.topic ? `Topic: ${form.topic}\n\n` : '')
const messageMaxLength = computed(() => messageLimit - topicPrefix.value.length)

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
        message: topicPrefix.value + message,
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
        <label for="topic">Topic <span class="optional">(optional)</span></label>
        <select id="topic" v-model="form.topic">
          <option value="">Choose a topic</option>
          <option v-for="topic in topics" :key="topic">{{ topic }}</option>
        </select>
      </div>
      <div class="field">
        <label for="message">Message</label>
        <textarea id="message" v-model="form.message" :maxlength="messageMaxLength" rows="5" required></textarea>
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
