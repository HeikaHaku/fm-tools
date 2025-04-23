import 'nuxt/schema';
import 'vue-router';

declare module 'nuxt/schema' {
  export interface PageMeta {
    icon?: string;
    label?: string;
    role?: RoleType;
  }
}

declare module 'vue-router' {
  export interface RouteMeta {
    icon?: string;
    label?: string;
    role?: RoleType;
  }
}
