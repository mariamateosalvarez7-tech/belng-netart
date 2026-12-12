<script setup>
import { onMounted } from 'vue'
import { moodStore } from '../stores/moodStore'

const times = [
  { name: 'Mañana', label: 'Mañana · Despertar', desc: 'Claridad alta y luz abierta' },
  { name: 'Tarde', label: 'Tarde · Transición', desc: 'Equilibrio cálido y contraste medio' },
  { name: 'Noche', label: 'Noche · Pausa', desc: 'Atmósfera profunda y difuminada' }
]

onMounted(() => {
  if (moodStore.apiHourText.includes('Detectando')) {
    moodStore.fetchTimeFromAPI()
  }
})
</script>

<template>
  <section>
    <div class="progress mb-4" style="height: 4px; background-color: #333;">
      <div class="progress-bar" style="width: 100%; background-color: var(--accent);"></div>
    </div>

    <p class="text-uppercase small mb-1" style="color: var(--accent);">04 — Contexto Temporal (API)</p>
    <h1 class="h2 mb-2">Franja horaria de tu atmósfera</h1>
    
    <div class="alert alert-dark border-secondary d-inline-block py-2 px-3 mb-4">
      <small style="color: var(--accent);">● {{ moodStore.apiHourText }}</small>
    </div>

    <div class="row row-cols-1 row-cols-md-3 g-3 mb-4">
      <div v-for="t in times" :key="t.name" class="col">
        <div 
          class="card mood-card p-4 h-100"
          :class="{ selected: moodStore.timeOfDay === t.name }"
          role="button"
          tabindex="0"
          @click="moodStore.timeOfDay = t.name"
          @keyup.enter="moodStore.timeOfDay = t.name"
        >
          <h2 class="h5 mb-2">{{ t.label }}</h2>
          <p class="small text-secondary mb-0">{{ t.desc }}</p>
        </div>
      </div>
    </div>

    <div class="d-flex gap-3">
      <router-link to="/emocion" class="btn btn-netart-outline">← Vuelve atrás</router-link>
      <router-link to="/resultado" class="btn btn-netart">
        Generar mi atmósfera ✨
      </router-link>
    </div>
  </section>
</template>
