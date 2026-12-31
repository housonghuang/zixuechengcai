import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import 'katex/dist/katex.min.css'
import './style.css'
import './theme-light.css'
// 各学期学科的动画/浅色主题样式统一放在各自目录的 css 文件中
import './subjects/math/anim/math.css'
import './subjects/physics/anim/physics.css'
import './subjects/chemistry/anim/chemistry.css'
import './subjects/biology/anim/biology.css'
import './subjects/math-2/anim/math2.css'
import './subjects/physics-2/anim/physics2.css'
import './subjects/physics-3/anim/physics3.css'
import './subjects/physics-4/anim/physics4.css'
import './subjects/chemistry-2/anim/chemistry2.css'
import './subjects/chemistry-3/anim/chemistry3.css'
import './subjects/chemistry-4/anim/chemistry4.css'
import './subjects/biology-2/anim/biology2.css'
import './subjects/biology-3/anim/biology3.css'
import './subjects/biology-4/anim/biology4.css'
import './subjects/math-3/anim/math3.css'
import './subjects/math-4/anim/math4.css'
import './subjects/primary-math/anim/primary-math.css'
import './subjects/primary-math-2/anim/primary-math2.css'
import './subjects/junior-biology/anim/junior-biology.css'
import './subjects/junior-biology-2/anim/junior-biology-2.css'
import './subjects/junior-math/anim/junior-math.css'
import './subjects/junior-math-2/anim/junior-math2.css'
import './subjects/junior-math-3/anim/junior-math3.css'
import './subjects/junior-math-4/anim/junior-math4.css'
import './subjects/junior-math-5/anim/junior-math5.css'
import './subjects/junior-math-6/anim/junior-math6.css'
import './subjects/junior-physics-3/anim/junior-physics3.css'
import './subjects/junior-physics-4/anim/junior-physics4.css'
import './subjects/junior-biology-3/anim/junior-biology-3.css'
import './subjects/junior-biology-4/anim/junior-biology-4.css'
import './subjects/junior-physics-5/anim/junior-physics5.css'
import './subjects/junior-chemistry/anim/junior-chemistry.css'
import './subjects/junior-chemistry-2/anim/junior-chemistry2.css'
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
