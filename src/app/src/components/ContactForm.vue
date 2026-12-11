<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const isAuditRequest = route.query.topic === 'ai-security-audit'

const topics = [
  'Build something new',
  'Fix or improve existing software',
  'Connect tools or automate work',
  'AI Security Audit',
  'Not sure yet',
]

const goals = [
  'Save time',
  'Reduce manual work',
  'Launch or improve a product',
  'Clean up a messy process',
  'Reduce security risk',
  'Something else',
]

const step = ref(isAuditRequest ? 3 : 1)
const topic = ref(isAuditRequest ? 'AI Security Audit' : '')
const goal = ref(isAuditRequest ? 'Reduce security risk' : '')

const form = reactive({
  name: '',
  business: '',
  email: '',
  phone: '',
  message: '',
  website: '',
})

const sending = ref(false)
const sent = ref(false)
const error = ref('')

const progress = computed(() => `${(step.value / 3) * 100}%`)

function chooseTopic(value: string): void {
  topic.value = value
  error.value = ''
  step.value = 2
}

function chooseGoal(value: string): void {
  goal.value = value
  error.value = ''
  step.value = 3
}

function back(): void {
  error.value = ''
  step.value = Math.max(1, step.value - 1)
}

async function submit(): Promise<void> {
  error.value = ''

  if (!topic.value) {
    step.value = 1
    error.value = 'Choose what you want to talk about first.'
    return
  }

  if (!goal.value) {
    step.value = 2
    error.value = 'Choose your main goal first.'
    return
  }

  form.message = [
    `Topic: ${topic.value}`,
    `Goal: ${goal.value}`,
    'Source: adamstirtan.net contact wizard',
  ].join('\n')

  sending.value = true
  try {
    const response = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    const body = (await response.json().catch(() => ({}))) as { message?: string }
    if (!response.ok) {
      throw new Error(
        body.message ?? 'The message could not be sent. Please try again or email adamstirtan@gmail.com directly.',
      )
    }
    sent.value = true
  } catch (e) {
    error.value =
      e instanceof Error
        ? e.message
        : 'The message could not be sent. Please try again or email adamstirtan@gmail.com directly.'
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

      <div class="wizard-progress" aria-hidden="true">
        <span :style="{ width: progress }"></span>
      </div>
      <p class="wizard-step">Step {{ step }} of 3</p>

      <fieldset v-if="step === 1" class="wizard-panel">
        <legend>What do you want to talk about?</legend>
        <div class="choice-grid">
          <button
            v-for="option in topics"
            :key="option"
            class="choice-button"
            :class="{ selected: topic === option }"
            type="button"
            :aria-pressed="topic === option"
            @click="chooseTopic(option)"
          >
            {{ option }}
          </button>
        </div>
      </fieldset>

      <fieldset v-else-if="step === 2" class="wizard-panel">
        <legend>What is your main goal?</legend>
        <div class="choice-grid">
          <button
            v-for="option in goals"
            :key="option"
            class="choice-button"
            :class="{ selected: goal === option }"
            type="button"
            :aria-pressed="goal === option"
            @click="chooseGoal(option)"
          >
            {{ option }}
          </button>
        </div>
        <div class="wizard-actions">
          <button class="btn btn-ghost" type="button" @click="back">Back</button>
        </div>
      </fieldset>

      <div v-else class="wizard-panel">
        <h3>Where can I reach you?</h3>
        <div class="wizard-summary" aria-label="Your choices">
          <span>{{ topic }}</span>
          <span>{{ goal }}</span>
        </div>
        <div class="field">
          <label for="name">Your name</label>
          <input id="name" v-model="form.name" type="text" autocomplete="name" required />
        </div>
        <div class="field">
          <label for="email">Email</label>
          <input id="email" v-model="form.email" type="email" autocomplete="email" required />
        </div>
        <div class="wizard-actions">
          <button class="btn btn-ghost" type="button" @click="back">Back</button>
          <button class="btn btn-primary" type="submit" :disabled="sending">
            {{ sending ? 'Sending…' : 'Send' }}
          </button>
        </div>
      </div>

      <p class="form-note">No long form. Pick what fits, and I&rsquo;ll reply by email.</p>
      <p v-if="error" class="form-error" role="alert">{{ error }}</p>
    </form>

    <p v-else class="sent-banner" role="status">
      Thanks, I received your note. I&rsquo;ll reply by email.
    </p>
  </div>
</template>
