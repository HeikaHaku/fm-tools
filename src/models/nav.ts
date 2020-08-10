const NAV: { icon: string; text: string; link?: string; title?: string }[] = [
  { icon: 'mdi-view-dashboard', text: 'Home', link: '/' },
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
    icon: 'mdi-cash-usd',
    text: 'Shops',
    link: '/shop',
    title: "Omni's Shop District",
  },
  { icon: 'mdi-cog', text: 'Settings' },
];

export default NAV;
