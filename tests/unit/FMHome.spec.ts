import { mount } from '@vue/test-utils';
import FMHome from '@/components/FMHome.vue';

test('renders welcome', () => {
  const wrapper = mount(FMHome);
  const welcome = wrapper.get('v-card');
  expect(welcome.text()).toContain("Welcome to Haku's Fragmented Memories RP Toolkit.");
});
