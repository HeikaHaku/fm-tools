import { useStore } from 'vuex';
import { ref, computed } from 'vue';
import { SET_ACTIVE_CHARACTER, SET_EDIT_CHARACTER, SET_EDIT_PARTNER, UPLOAD_SHOP_JSON } from '@/store/actions';
import { Cart, Classes } from 'fm-tools';
import { Role } from '@/models';

export function getStoreUtils() {
  const store = useStore();

  const loading = computed(() => store.getters.status === 'loading');

  const characters = computed(() => store.getters.characters);

  const activeCharacter = computed(() => store.getters.character);

  const cart = computed((): Cart => store.getters.cart);

  const cartSize = computed(() => cart.value.length);

  const profile = computed(() => store.getters.profile);

  const profileTab = computed(() => store.getters.profileTab);

  const classes = computed(() => store.getters.classes);

  const editCharacter = computed(() => store.getters.editCharacter);

  const editPartner = computed(() => store.getters.editPartner);

  const sortedShops = computed(() => store.getters.sortedShops);

  const sortedPLs = computed(() => store.getters.sortedPLs);

  const setCharacter = (character: any): void => store.commit(SET_ACTIVE_CHARACTER, character);

  const setEditCharacter = (character: any = activeCharacter.value) => store.commit(SET_EDIT_CHARACTER, character);

  const setEditPartner = (partner: any) => store.commit(SET_EDIT_PARTNER, partner);

  const isActive = (character: { _id: any }): boolean => {
    if (activeCharacter.value) return activeCharacter.value?._id === character._id;
    return false;
  };

  const isAuthenticated = computed(() => store.getters.isAuthenticated);

  const setupClasses = (character: { value: { type: any } }) => {
    const cls = ref({} as Classes);
    const classNames = ref([] as string[]);

    for (const c of classes.value) {
      if (!c.hidden || (Role[activeCharacter.value.role] >= Role['Staff' as never] && c.type === character.value.type)) {
        cls.value[c.name] = {
          description: c.description,
          subclasses: c.subclasses.filter((subclass: { hidden: any }) => !subclass.hidden || Role[activeCharacter.value.role] >= Role['Staff' as never]),
        };
        classNames.value.push(c.name);
      } else continue;
    }
    return { classes: cls, classNames };
  };

  const upload_shops = () => store.dispatch(UPLOAD_SHOP_JSON);

  return {
    loading,
    characters,
    activeCharacter,
    cart,
    cartSize,
    profile,
    profileTab,
    classes,
    editCharacter,
    editPartner,
    sortedShops,
    sortedPLs,
    setCharacter,
    setEditCharacter,
    setEditPartner,
    isActive,
    isAuthenticated,
    setupClasses,
    upload_shops,
  };
}
