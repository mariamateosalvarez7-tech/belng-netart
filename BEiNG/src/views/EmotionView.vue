<script setup>
import { moodStore } from '../stores/moodStore'

const emotions = [
  { name: 'Tristeza', speed: 12, desc: 'movimientos pausados que se recogen hacia dentro' },
  { name: 'Alegría', speed: 4, desc: 'formas expansivas que vibran hacia el exterior' },
  { name: 'Miedo', speed: 2.5, desc: 'pulsaciones rápidas y contornos tensos' },
  { name: 'Duda', speed: 7, desc: 'trayectorias oscilantes que buscan dirección' },
  { name: 'Melancolía', speed: 14, desc: 'capas difusas que flotan en la memoria' },
  { name: 'Emoción', speed: 3.5, desc: 'destellos dinámicos en constante apertura' },
  { name: 'Efímero', speed: 5, desc: 'estelas ligeras que aparecen y se disuelven' },
  { name: 'Euforia', speed: 2, desc: 'expansión intensa de energía y contraste' },
  { name: 'Esperanza', speed: 6, desc: 'ascenso suave hacia zonas luminosas' },
  { name: 'Ilusión', speed: 4.5, desc: 'órbitas ligeras llenas de impulso' },
  { name: 'Entusiasmo', speed: 3, desc: 'ritmo vivo y magnético' },
  { name: 'Indiferencia', speed: 18, desc: 'quietud suspendida sin apenas fricción' },
  { name: 'Asco', speed: 5.5, desc: 'formas densas que se repelen entre sí' },
  { name: 'Ira', speed: 1.8, desc: 'choques rápidos de alta temperatura' },
  { name: 'Rechazo', speed: 6.5, desc: 'desplazamiento hacia los bordes del lienzo' }
]
</script>

<template>
  <section>
    <div class="progress mb-4" style="height: 4px; background-color: #333;">
      <div class="progress-bar" style="width: 66%; background-color: var(--accent);"></div>
    </div>

    <p class="text-uppercase small mb-1" style="color: var(--accent);">03 — Emoción</p>
    <h1 class="h2 mb-2">¿Con qué palabra sientes más afinidad ahora mismo?</h1>
    <p class="text-secondary mb-4">Esta elección definirá el ritmo y la animación de tu obra.</p>

    <div class="row row-cols-2 row-cols-sm-3 row-cols-md-5 g-3 mb-4">
      <div v-for="item in emotions" :key="item.name" class="col">
        <div 
          class="card mood-card p-3 text-center h-100 justify-content-center"
          :class="{ selected: moodStore.emotion?.name === item.name }"
          role="button"
          tabindex="0"
          @click="moodStore.emotion = item"
          @keyup.enter="moodStore.emotion = item"
        >
          <span class="fw-semibold">{{ item.name }}</span>
        </div>
      </div>
    </div>

    <div class="d-flex gap-3">
      <router-link to="/color" class="btn btn-netart-outline">← Vuelve atrás</router-link>
      <router-link 
        to="/franja" 
        class="btn btn-netart" 
        :class="{ disabled: !moodStore.emotion }"
      >
        Continúa →
      </router-link>
    </div>
  </section>
</template>
