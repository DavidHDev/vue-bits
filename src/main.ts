import './css/main.css';
import 'primeicons/primeicons.css';

import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import { installThemeShortcut } from './composables/useTheme';
import { preventFocusZoom } from './utils/inputMode';
import './utils/motionPreference';

import Aura from '@primeuix/themes/aura';
import PrimeVue from 'primevue/config';

const app = createApp(App);

app.use(router);
app.use(PrimeVue, { theme: { preset: Aura } });

installThemeShortcut();
preventFocusZoom();

app.mount('#app');
