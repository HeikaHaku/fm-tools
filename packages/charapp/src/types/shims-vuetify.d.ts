declare module 'vuetify';
declare module 'vuetify/lib/components';
declare module 'vuetify/lib/directives';
declare module 'vuetify/lib';

interface BaseColors {
  background: string;
  surface: string;
  primary: string;
  secondary: string;
  success: string;
  warning: string;
  error: string;
  info: string;
}
interface OnColors {
  'on-background': string;
  'on-surface': string;
  'on-primary': string;
  'on-secondary': string;
  'on-success': string;
  'on-warning': string;
  'on-error': string;
  'on-info': string;
}

declare interface ThemeDefinitionColors extends BaseColors, Partial<OnColors> {
  [key: string]: string | undefined;
}

declare interface ThemeDefinition {
  dark: boolean;
  colors: ThemeDefinitionColors;
  variables?: Record<string, string | number>;
}
