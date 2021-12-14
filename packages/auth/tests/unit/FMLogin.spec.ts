import { mount, config } from '@vue/test-utils';
import FMLogin from '@/components/FMLogin.vue';

config.global.config.warnHandler = undefined;

test('Sets username', async () => {
  const wrapper = mount(FMLogin);
  const input = wrapper.find('v-text-field#username');

  console.log(wrapper.vm.instance);

  await wrapper.setData({ login: { name: 'test', password: '' } });
  expect(input.text()).toBe('test');
  //console.log(wrapper);
  wrapper.vm.getInstance().login();

  //await input.setValue('test');
  //expect(input.element.value).toBe('test');
});
