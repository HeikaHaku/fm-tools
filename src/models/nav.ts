export enum ROLE {
  Member,
  Staff,
  Admin,
  Root,
}
export const NAV: { icon: string; text: string; link?: string; title?: string; auth?: ROLE }[] = [
  { icon: 'mdi-home', text: 'Home', link: '/' },
  {
    icon: 'mdi-text-box-multiple-outline',
    text: 'Character App Maker',
    link: '/charapp',
  },
  {
    icon: 'mdi-calculator',
    text: 'EP Calculator',
    link: '/epcalc',
    title: 'Jogress/Xros EP Cost Calculator',
  },
  {
    icon: 'mdi-store',
    text: 'Shop',
    link: '/shop',
    title: "Omni's Shop District",
    auth: ROLE.Staff,
  },
  {
    icon: 'mdi-chart-bar',
    text: 'Stats',
  },
  {
    icon: 'mdi-cog',
    text: 'Admin CP',
    link: '/admin',
    title: 'Admin CP',
    auth: ROLE.Staff,
  },
];

export const ACCOUNT: { icon: string; text: string; link?: string; auth?: boolean }[] = [
  { icon: 'mdi-account-key', text: 'Login', link: '/login' },
  {
    icon: 'mdi-account-plus',
    text: 'Register',
    link: '/register',
  },
  {
    icon: 'mdi-account',
    text: 'Profile',
    link: '/profile',
    auth: true,
  },
  {
    icon: 'mdi-bag-personal',
    text: 'Inventory',
    link: '',
    auth: true,
  },
  {
    icon: 'mdi-account-off',
    text: 'Sign Out',
    link: '#',
    auth: true,
  },
];

export const ADMIN_NAV: { icon: string; text: string; link?: string; auth?: ROLE }[] = [
  {
    icon: 'mdi-account-box',
    text: 'Edit Member',
    link: '/members',
    auth: ROLE.Staff,
  },
  {
    icon: 'mdi-pencil',
    text: 'Audit Logs',
    link: '/audits',
    auth: ROLE.Staff,
  },
  {
    icon: 'mdi-account-multiple',
    text: 'Edit Classes',
    link: '/classes',
    auth: ROLE.Admin,
  },
  {
    icon: 'mdi-function-variant',
    text: 'Edit Formulas',
    link: '/formulas',
    auth: ROLE.Admin,
  },
  {
    icon: 'mdi-lightning-bolt',
    text: 'Edit Power Levels',
    link: '/power-levels',
    auth: ROLE.Admin,
  },
  {
    icon: 'mdi-cart',
    text: 'Edit Shops',
    link: '/shops',
    auth: ROLE.Admin,
  },
  {
    icon: 'mdi-form-select',
    text: 'Edit Forms',
    auth: ROLE.Admin,
  },
];

export const ADMIN_MEMBER_NAV: { icon: string; text: string }[] = [
  {
    icon: '',
    text: 'Find Member',
  },
  {
    icon: '',
    text: 'Member List',
  },
];

export const PROFILE_NAV: { icon: string; text: string; link?: string; title?: string; tab?: string; auth?: ROLE }[] = [
  {
    icon: '',
    text: 'Profile',
    title: 'My Profile',
    link: '/profile',
  },
  {
    icon: '',
    text: 'My Characters',
    tab: 'tab-Characters',
  },
];
