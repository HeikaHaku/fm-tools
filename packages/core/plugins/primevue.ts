import PrimeVue from 'primevue/config';
import ToastService from 'primevue/toastservice';

import Tooltip from 'primevue/tooltip';
import { App } from 'vue';

import 'primeflex/primeflex.css';
import 'primevue/resources/themes/arya-green/theme.css';
import 'primevue/resources/primevue.min.css';
import 'primeicons/primeicons.css';

// Can add global components here
export default {
  install(app: App): App {
    return app.use(PrimeVue, { ripple: true }).use(ToastService).directive('Tooltip', Tooltip);
  },
};
