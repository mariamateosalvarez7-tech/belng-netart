<script setup>
import { onMounted, ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import gsap from 'gsap'
import { moodStore } from '../stores/moodStore'

const router = useRouter()
const orb1 = ref(null)
const orb2 = ref(null)
const orb3 = ref(null)

const activeColor = computed(() => moodStore.color || { name: 'Azul', c1: '#6789e8', c2: '#b7d9ff', c3: '#263b83' })
const activeEmotion = computed(() => moodStore.emotion || { name: 'Calma', speed: 8, desc: 'formas suaves en equilibrio' })

const bgByTime = computed(() => {
  if (moodStore.timeOfDay === 'Mañana') return '#232820'
  if (moodStore.timeOfDay === 'Tarde') return '#221c26'
  return '#0d0f17'
})

onMounted(() => {
  if (!moodStore.animationsPaused) {
    const duration = activeEmotion.value.speed
    gsap.to(orb1.value, { x: 45, y: -30, scale: 1.15, rotation: 25, duration: duration, repeat: -1, yoyo: true, ease: 'sine.inOut' })
    gsap.to(orb2.value, { x: -50, y: 35, scale: 0.9, rotation: -30, duration: duration * 1.2, repeat: -1, yoyo: true, ease: 'sine.inOut' })
    gsap.to(orb3.value, { x: 30, y: 40, scale: 1.2, rotation: 15, duration: duration * 1.4, repeat: -1, yoyo: true, ease: 'sine.inOut' })
  }
})

function restartExperience() {
  moodStore.reset()
  router.push('/')
}

function downloadArt() {
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="700" viewBox="0 0 1200 700">
    <defs>
      <filter id="blur"><feGaussianBlur stdDeviation="45"/></filter>
      <radialGradient id="g1"><stop stop-color="${activeColor.value.c1}"/><stop offset="1" stop-color="${activeColor.value.c1}" stop-opacity="0"/></radialGradient>
      <radialGradient id="g2"><stop stop-color="${activeColor.value.c2}"/><stop offset="1" stop-color="${activeColor.value.c2}" stop-opacity="0"/></radialGradient>
      <radialGradient id="g3"><stop stop-color="${activeColor.value.c3}"/><stop offset="1" stop-color="${activeColor.value.c3}" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="1200" height="700" fill="${bgByTime.value}"/>
    <ellipse cx="400" cy="300" rx="340" ry="290" fill="url(#g1)" filter="url(#blur)"/>
    <ellipse cx="800" cy="320" rx="310" ry="270" fill="url(#g2)" filter="url(#blur)"/>
    <ellipse cx="600" cy="520" rx="330" ry="240" fill="url(#g3)" filter="url(#blur)"/>
    <text x="60" y="615" fill="#f2efe9" font-family="Arial" font-size="34" font-weight="bold">${activeEmotion.value.name} · ${activeColor.value.name}</text>
    <text x="60" y="655" fill="#aaa69f" font-family="Arial" font-size="18">BELN(G) NET ART · Franja: ${moodStore.timeOfDay}</text>
  </svg>`

  const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `atmosfera-${activeEmotion.value.name.toLowerCase()}.svg`
  link.click()
  URL.revokeObjectURL(url)
}
</script>

<template>
  <section>
    <p class="text-uppercase small mb-1" style="color: var(--accent);">05 — Tu composición</p>
    <div class="d-flex flex-wrap gap-2 mb-2">
      <span class="badge bg-dark border border-secondary">{{ activeColor.name }}</span>
      <span class="badge bg-dark border border-secondary">{{ activeEmotion.name }}</span>
      <span class="badge bg-dark border border-secondary">{{ moodStore.timeOfDay }}</span>
    </div>

    <h1 class="display-5 fw-bold mb-2">{{ activeEmotion.name }} en {{ activeColor.name.toLowerCase() }}</h1>
    <p class="text-secondary mb-4">
      Una atmósfera de tonalidad {{ activeColor.name.toLowerCase() }}, con {{ activeEmotion.desc }}. 
      Generada durante la franja de {{ moodStore.timeOfDay.toLowerCase() }}.
    </p>

    <div 
      class="art-canvas rounded-4 border border-secondary position-relative overflow-hidden mb-4"
      :style="{ backgroundColor: bgByTime, height: '380px' }"
      role="img"
      :aria-label="`Obra abstracta de color ${activeColor.name} representando ${activeEmotion.name}`"
    >
      <div ref="orb1" class="orb" :style="{ backgroundColor: activeColor.c1, top: '10%', left: '15%' }"></div>
      <div ref="orb2" class="orb" :style="{ backgroundColor: activeColor.c2, top: '20%', right: '15%' }"></div>
      <div ref="orb3" class="orb" :style="{ backgroundColor: activeColor.c3, bottom: '5%', left: '35%' }"></div>
    </div>

    <div class="d-flex flex-wrap gap-3">
      <button @click="downloadArt" class="btn btn-netart">
        Descargar obra (.SVG)
      </button>
      <button class="btn btn-netart-outline" data-bs-toggle="modal" data-bs-target="#fullscreenModal">
        Ampliar en pantalla
      </button>
      <button @click="restartExperience" class="btn btn-netart-outline">
        Volver a empezar
      </button>
    </div>

    <div class="modal fade" id="fullscreenModal" tabindex="-1" aria-labelledby="modalLabel" aria-hidden="true">
      <div class="modal-dialog modal-fullscreen">
        <div class="modal-content bg-dark text-light">
          <div class="modal-header border-secondary">
            <h2 class="modal-title h5" id="modalLabel">{{ activeEmotion.name }} · {{ activeColor.name }} ({{ moodStore.timeOfDay }})</h2>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Cerrar"></button>
          </div>
          <div class="modal-body p-0 position-relative overflow-hidden" :style="{ backgroundColor: bgByTime }">
            <div class="orb" :style="{ backgroundColor: activeColor.c1, top: '15%', left: '20%', width: '45vw', height: '45vw' }"></div>
            <div class="orb" :style="{ backgroundColor: activeColor.c2, top: '25%', right: '15%', width: '40vw', height: '40vw' }"></div>
            <div class="orb" :style="{ backgroundColor: activeColor.c3, bottom: '10%', left: '35%', width: '42vw', height: '42vw' }"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.orb {
  position: absolute;
  width: 260px;
  height: 260px;
  border-radius: 50%;
  filter: blur(45px);
  opacity: 0.85;
  mix-blend-mode: screen;
}
</style>