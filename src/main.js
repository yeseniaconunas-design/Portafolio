import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './styles/main.css'
import "nes.css/css/nes.min.css";

createApp(App)
  .use(router)
  .mount('#app')