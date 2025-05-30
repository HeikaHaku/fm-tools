import 'vue-router';

declare module 'vue-router' {
  export interface RouteMeta {
    icon?: string;
    label?: string;
    role?: RoleType;
  }
}

declare module '#app' {
  interface PageMeta {
    icon?: string;
    label?: string;
    role?: RoleType;
  }
}

export {};
