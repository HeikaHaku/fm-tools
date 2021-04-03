import { App } from 'vue';
import { createVuetify } from 'vuetify';

export default function useVuetify(app: App<Element>) {
  return app.use(
    createVuetify({
      theme: {
        defaultTheme: 'dark',
      },
    })
  );
}
