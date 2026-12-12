<script setup>
import { moodStore } from '../stores/moodStore'

const colors = [
  { name: 'Azul', c1: '#6789e8', c2: '#b7d9ff', c3: '#263b83', desc: 'Calma, profundidad, introspección' },
  { name: 'Rojo', c1: '#e84a5f', c2: '#ff847c', c3: '#7a1c24', desc: 'Intensidad, pulso, urgencia' },
  { name: 'Verde', c1: '#a8c878', c2: '#d5e89a', c3: '#416b56', desc: 'Equilibrio, brote, respiro' },
  { name: 'Amarillo', c1: '#f9d423', c2: '#fff3b0', c3: '#b58900', desc: 'Luz, exposición, alerta' },
  { name: 'Naranja', c1: '#ff8a4c', c2: '#ffd36e', c3: '#a83226', desc: 'Calidez, impulso, movimiento' },
  { name: 'Rosa', c1: '#f18cae', c2: '#ffd2df', c3: '#a63d70', desc: 'Sensibilidad, ternura, apertura' },
  { name: 'Lila', c1: '#ad86e8', c2: '#f0a5d7', c3: '#573a99', desc: 'Misterio, transición, ensueño' },
  { name: 'Blanco', c1: '#ffffff', c2: '#d9d9d9', c3: '#8c8c8c', desc: 'Vacío, claridad, silencio' },
  { name: 'Gris', c1: '#777b82', c2: '#c5c8ce', c3: '#30333c', desc: 'Niebla, pausa, neutralidad' },
  { name: 'Negro', c1: '#3a3a40', c2: '#6e6e78', c3: '#09090b', desc: 'Refugio, sombra, densidad' }
]

function selectColor(colorObj) {
  moodStore.color = colorObj
}
</script>

<template>
  <section>
    <div class="progress mb-4" style="height: 4px; background-color: #333;">
      <div class="progress-bar" style="width: 33%; background-color: var(--accent);"></div>
    </div>

    <p class="text-uppercase small mb-1" style="color: var(--accent);">02 — Color</p>
    <h1 class="h2 mb-2">¿Con qué color te sientes más identificad@?</h1>
    <p class="text-secondary mb-4">Selecciona una tarjeta. Puedes navegar con el tabulador y pulsar Enter.</p>

    <div class="row row-cols-2 row-cols-md-5 g-3 mb-4">
      <div v-for="item in colors" :key="item.name" class="col">
        <div 
          class="card mood-card h-100 p-3 text-center"
          :class="{ selected: moodStore.color?.name === item.name }"
          role="button"
          tabindex="0"
          :aria-label="'Seleccionar color ' + item.name"
          @click="selectColor(item)"
          @keyup.enter="selectColor(item)"
        >
          <div 
            class="rounded-circle mx-auto mb-2 border border-light" 
            :style="{ width: '48px', height: '48px', backgroundColor: item.c1 }"
          ></div>
          <h2 class="h6 mb-1">{{ item.name }}</h2>
          <p class="small text-secondary mb-0" style="font-size: 0.75rem;">{{ item.desc }}</p>
        </div>
      </div>
    </div>

    <div class="d-flex gap-3">
      <router-link to="/" class="btn btn-netart-outline">← Vuelve atrás</router-link>
      <router-link 
        to="/emocion" 
        class="btn btn-netart" 
        :class="{ disabled: !moodStore.color }"
      >
        Continúa →
      </router-link>
    </div>
  </section>
</template>
