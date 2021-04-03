import { createApp } from 'vue';
import App from './App.vue';
import './registerServiceWorker';
import store from './store';
//import vuetify from './plugins/vuetify';
import useVuetify from './plugins/vuetify';
import router from './router';
//import VueSweetalert2 from 'vue-sweetalert2';

import 'sweetalert2/dist/sweetalert2.min.css';
import { setToken } from './plugins/axios';

import { PrismEditor } from 'vue-prism-editor';
import 'vue-prism-editor/dist/prismeditor.min.css'; // import the styles

//import PerfectScrollbar from 'vue2-perfect-scrollbar';
import PerfectScrollbar from 'vue3-perfect-scrollbar';
import 'vue3-perfect-scrollbar/dist/vue3-perfect-scrollbar.css';

//import VueQuillEditor from 'vue-quill-editor';
import 'quill/dist/quill.core.css'; // import styles
import 'quill/dist/quill.snow.css'; // for snow theme
import 'quill/dist/quill.bubble.css'; // for bubble theme

import useQuill from './plugins/quill';

//Vue.use(VueSweetalert2);

//Vue.use(PerfectScrollbar);

//Vue.component('PrismEditor', PrismEditor);

//Vue.use(VueQuillEditor /* { default global options } */);

setToken();

const app = createApp(App).use(store).use(router).use(PerfectScrollbar);

useVuetify(app);
useQuill(app);

app.component('PrismEditor', PrismEditor);

router.isReady().then(() => app.mount('#app'));
