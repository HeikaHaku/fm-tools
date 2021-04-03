/* eslint-disable */

declare module '*.vue' {
  import type { defineComponent } from 'vue';
  const component: defineComponent<{}, {}, any>;
  export default component;
}

declare module 'vuetify/lib' {
  import 'vuetify/types/lib';
}

declare module 'vuetify' {
  import 'vuetify';
  export function createVuetify(options: any): any;
  export function useVuetify(): any;
}
