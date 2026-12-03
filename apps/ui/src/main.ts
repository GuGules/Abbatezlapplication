import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import PrimeVue from 'primevue/config';
import Aura from '@primeuix/themes/aura';
import ToastService from 'primevue/toastservice';
import { createPinia } from 'pinia';

const app = createApp(App)
const pinia = createPinia(); 

app.use(ToastService);
app.use(pinia)
app.use(PrimeVue, {
    theme: {
        preset: Aura,
        options: {
            prefix: 'p',
            darkModeSelector: 'none',
            cssLayer: false,
            cssVariables: true
        }
    },
    license: import.meta.env.VITE_PV_LICENCE_KEY
})

app.mount('#app')
