import { createApp } from 'vue'
import '@salesforce-ux/design-system/assets/styles/salesforce-lightning-design-system.css'
import './style.css'
import App from './App.vue'
import router from './router'

createApp(App).use(router).mount('#app')
