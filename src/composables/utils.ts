import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';
import { AUTH_LOGOUT } from '@/store/actions';
import Swal from 'sweetalert2';
import { Role, NAV, ACCOUNT } from '@/models';
import { Link, NavList } from 'fm-tools';

export function getUtils() {
  const store = useStore();
  const router = useRouter();

  const auth = (link: Link): boolean => {
    if (!link.auth) return true;
    if (!store.getters.isAuthenticated) return false;
    let role = store.getters.profile.role;
    if (!role) return false;
    role = Role[role];
    return role >= link.auth;
  };

  const logout = (): void => {
    store.dispatch(AUTH_LOGOUT).then(() => {
      Swal.fire('Success', 'You have been logged out successfully.', 'success').then(() => {
        router.push('/login');
      });
    });
  };

  const nav = computed(() => {
    return NAV.filter((a: Link) => {
      return a.auth ? auth(a) : true;
    });
  });

  const account = computed((): NavList => ACCOUNT.filter((a) => (a.auth ? store.getters.isAuthenticated : !store.getters.isAuthenticated)));

  const print = (...items: any[]) => console.log(...items);

  const bounded = ({ min = 1, max = 999, value }: { min?: number; max?: number; value: number }): number => {
    if (max === 0) max = 999;
    if (value < min) return min;
    if (value > max) return max;
    return value;
  };

  return { nav, auth, account, logout, print, bounded };
}
