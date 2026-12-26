import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import 'katex/dist/katex.min.css'
import './style.css'
import './theme-light.css'
import './subjects/math-2/anim/math2.css'
import './subjects/physics-2/anim/physics2.css'
import { applyThemeToDocument } from './core/storage/theme'
import { loadAllSubjects } from './core/subjectLoader'

applyThemeToDocument()

async function bootstrap() {
  try {
    await loadAllSubjects()
  } catch (err) {
    console.error('加载学科数据失败', err)
  }
  createApp(App).use(router).mount('#app')
}

void bootstrap()
