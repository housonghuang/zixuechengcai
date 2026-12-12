import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import 'katex/dist/katex.min.css'
import './style.css'
import './theme-light.css'
import { applyThemeToDocument } from './core/storage/theme'

applyThemeToDocument()

createApp(App).use(router).mount('#app')
