import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import './styles.css' // kalau ada tailwind

createApp(App).use(router).mount('#app')
