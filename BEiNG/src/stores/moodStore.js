import { reactive } from 'vue'

export const moodStore = reactive({
  color: null, 
  emotion: null, 
  timeOfDay: 'Mañana', 
  apiHourText: 'Detectando franja horaria...',
  animationsPaused: false,

  async fetchTimeFromAPI() {
    try {
      const response = await fetch('https://timeapi.io/api/time/current/zone?timeZone=Europe%2FMadrid')
      const data = await response.json()
      const hour = data.hour

      if (hour >= 6 && hour < 14) {
        this.timeOfDay = 'Mañana'
      } else if (hour >= 14 && hour < 21) {
        this.timeOfDay = 'Tarde'
      } else {
        this.timeOfDay = 'Noche'
      }
      this.apiHourText = `Hora real detectada vía API (${data.time}h) → Franja: ${this.timeOfDay}`
    } catch (error) {
      // Plan B por si la API falla sin internet
      const localHour = new Date().getHours()
      this.timeOfDay = localHour >= 6 && localHour < 14 ? 'Mañana' : localHour < 21 ? 'Tarde' : 'Noche'
      this.apiHourText = `Franja detectada localmente: ${this.timeOfDay}`
    }
  },

  reset() {
    this.color = null
    this.emotion = null
  }
})
