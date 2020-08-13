import Vue from 'vue';
import App from './App.vue';
import './registerServiceWorker';
import store from './store';
import vuetify from './plugins/vuetify';
import router from './router';
import VueSweetalert2 from 'vue-sweetalert2';

import 'sweetalert2/dist/sweetalert2.min.css';
import { setToken } from './plugins/axios';

import Loading from '@/components/lib/Loading.vue';
import { PrismEditor } from 'vue-prism-editor';
import 'vue-prism-editor/dist/prismeditor.min.css'; // import the styles

Vue.use(VueSweetalert2);
Vue.component('Loading', Loading);

Vue.component('PrismEditor', PrismEditor);

Vue.config.productionTip = false;

setToken();

new Vue({
  store,
  vuetify,
  router,
  render: (h) => h(App),
}).$mount('#app');
