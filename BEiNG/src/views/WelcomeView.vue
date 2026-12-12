<script setup>
import { onMounted, ref } from 'vue'
import gsap from 'gsap'
import { moodStore } from '../stores/moodStore'

const titleRef = ref(null)

onMounted(() => {
  moodStore.fetchTimeFromAPI() 
  if (!moodStore.animationsPaused) {
    gsap.from(titleRef.value, { y: 30, opacity: 0, duration: 1, ease: 'power3.out' })
  }
})
</script>

<template>
  <section class="row align-items-center">
    <div class="col-lg-8">
      <p class="text-uppercase small mb-2" style="color: var(--accent); letter-spacing: 2px;">
        01 — Detente un momento
      </p>
      <h1 ref="titleRef" class="display-2 fw-bold mb-4">
        ¿Cómo te sientes hoy?
      </h1>
      <p class="lead text-secondary mb-4">
        Si tu estado de ánimo pudiera convertirse en una atmósfera visual, ¿qué veríamos? 
        Responde de forma intuitiva. No hay respuestas correctas ni guardamos tus datos.
      </p>
      <router-link to="/color" class="btn btn-netart btn-lg">
        Comenzar la experiencia →
      </router-link>
    </div>

    <div class="col-lg-4 mt-4 mt-lg-0">
      <div class="card mood-card p-4">
        <h2 class="h6 text-uppercase" style="color: var(--accent);">Sobre el proyecto</h2>
        <p class="small text-secondary mb-0">
          Obra de Net.Art que cruza tu percepción cromática, tu emoción actual y 
          la franja horaria real para generar una pieza abstracta única.
        </p>
      </div>
    </div>
  </section>
</template>
