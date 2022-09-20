import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import store from '@fm-tools/core/store';
import vuetify from '@fm-tools/core/plugins/vuetify';
import PrimeVue from '@fm-tools/core/plugins/primevue';
import { loadFonts } from '@fm-tools/core/plugins/webfontloader';
import axios from 'axios';
import VueAxios from 'vue-axios';

import 'primeflex/primeflex.css';
import 'primevue/resources/themes/arya-green/theme.css';
import 'primevue/resources/primevue.min.css';
import 'primeicons/primeicons.css';

loadFonts();

createApp(App)
  .use(router)
  .use(store)
  .use(PrimeVue)
  /*.use(vuetify)*/
  .use(VueAxios, axios)
  .mount('#app');
