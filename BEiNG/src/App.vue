<script setup>
import { moodStore } from './stores/moodStore'
</script>

<template>
  <div :class="{ 'reduce-motion': moodStore.animationsPaused }" class="container py-4 d-flex flex-column min-vh-100">
    <header class="d-flex justify-content-between align-items-center border-bottom border-secondary pb-3 mb-4">
      <router-link to="/" class="text-decoration-none text-light fw-bold tracking-wider">
        BEiNG <span style="color: var(--accent)">/ NET ART</span>
      </router-link>

      <button 
        @click="moodStore.animationsPaused = !moodStore.animationsPaused"
        class="btn btn-sm btn-outline-secondary text-light"
        :aria-pressed="moodStore.animationsPaused"
      >
        {{ moodStore.animationsPaused ? '▶ Reanudar movimiento' : '⏸ Pausar movimiento' }}
      </button>
    </header>

    <main class="flex-grow-1 d-flex flex-column justify-content-center">
      <router-view />
    </main>

    <footer class="border-top border-secondary pt-3 mt-5 d-flex justify-content-between text-secondary small">
      <span>Una imagen de lo que no siempre es visible</span>
      <span>Práctica 2 · Diseño Web</span>
    </footer>
  </div>
</template>
