import { createRouter, createWebHashHistory } from 'vue-router'
import WelcomeView from '../views/WelcomeView.vue'
import ColorView from '../views/ColorView.vue'
import EmotionView from '../views/EmotionView.vue'
import TimeView from '../views/TimeView.vue'
import ResultView from '../views/ResultView.vue'

const routes = [
  { path: '/', name: 'welcome', component: WelcomeView },
  { path: '/color', name: 'color', component: ColorView },
  { path: '/emocion', name: 'emotion', component: EmotionView },
  { path: '/franja', name: 'time', component: TimeView },
  { path: '/resultado', name: 'result', component: ResultView }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
