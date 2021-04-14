<template>
  <div class="members">
    <v-navigation-drawer v-model="drawer" absolute clipped>
      <v-list dense>
        <v-list-item
          link
          v-for="(i, index) in nav"
          :key="index"
          @click="tab = 'tab-' + i.text"
          :class="'tab-' + i.text === tab ? 'v-list-item--active primary--text' : ''"
        >
          <v-list-item-action>
            <v-icon>{{ i.icon }}</v-icon>
          </v-list-item-action>
          <v-list-item-content>
            <v-list-item-title>{{ i.text }}</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-main :style="`padding: 0px 0px 0px ${drawer ? '256px' : '0px'}; height: 100%; background: #2d2d2d;`">
      <perfect-scrollbar>
        <v-tabs v-model="tab" class="elevation-2 admin-nav px-16" dark grow style="height: 100%">
          <v-tab-item value="tab-Find Member" style="height: 100%">
            <FindMember @currencies="currencies = $event" @user="user = $event" @original="originalCurrencies = $event" @submit="tab = $event"></FindMember>
          </v-tab-item>
          <v-tab-item value="tab-Edit Member" style="height: 100%">
            <EditMember :user="user" :currencies="currencies" :originalCurrencies="originalCurrencies" @reset="reset" @user="user = $event"></EditMember>
          </v-tab-item>
          <v-tab-item value="tab-Member List" style="height: 100%">
            <v-container v-if="!!users" fluid fill-height>
              <v-row align="center" justify="center">
                <v-data-table :headers="headers" :items="users" multi-sort>
                  <template v-slot:[`item.edit`]="{ item }">
                    <v-btn icon color="green" @click="edit(item)"><v-icon>mdi-account-edit</v-icon></v-btn>
                  </template>
                </v-data-table>
              </v-row>
            </v-container>
          </v-tab-item>
        </v-tabs>
      </perfect-scrollbar>
    </v-main>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue';
import { useStore } from 'vuex';
import { ADMIN_MEMBER_NAV } from '@/models/nav';
import { USER_REQUEST_ALL } from '@/store/actions/user';
import { CLASS_REQUEST } from '@/store/actions/classes';
import { SHOP_REQUEST } from '@/store/actions/shops';
import FindMember from './Members/Find.vue';
import EditMember from './Members/Edit.vue';

const store = useStore();

const username = ref('');
const user = ref({ name: '', email: '', role: '' });
const users = ref([]);
const selected = ref('');
const nav = ref(ADMIN_MEMBER_NAV);
const drawer = ref(true);
const tab = ref('');

const item_dialog = ref({ show: false, shop: Object, item: Object, num: 0, price: 0 });
const headers = ref([
  {
    text: 'Name',
    align: 'start',
    value: 'name',
  },
  {
    text: 'Email',
    value: 'email',
  },
  {
    text: 'Role',
    value: 'role',
  },
  {
    text: 'Edit',
    value: 'edit',
    sortable: false,
  },
]);

const currencies = ref([] as { name: string; currency: number }[]);
const originalCurrencies = ref({} as { [name: string]: number });

const reset = () => {
  tab.value = 'tab-Find Member';
  username.value = '';
  user.value = { name: '', email: '', role: '' };
};

const load_users = () => {
  if (tab.value === 'tab-Member List') store.dispatch(USER_REQUEST_ALL).then((usrs) => (users.value = usrs));
  else users.value = [];
};

const toggle = () => (drawer.value = !(user.value && user.value.name));

const edit = (member: {
  name: string;
  email: string;
  role: string;
  characters: { name: string; original: string; partners: { name: string; original: string }[] }[];
  currencies: { [s: string]: number } | ArrayLike<number>;
}) => {
  currencies.value = [];
  originalCurrencies.value = {};
  for (const c of member.characters) {
    c.original = JSON.parse(JSON.stringify(c.name));
    for (const p of c.partners) {
      p.original = JSON.parse(JSON.stringify(p.name));
    }
  }
  for (const c of Object.entries(member.currencies)) {
    currencies.value.push({ name: c[0].charAt(0).toUpperCase() + c[0].slice(1), currency: c[1] });
    originalCurrencies.value[c[0].charAt(0).toUpperCase() + c[0].slice(1)] = c[1];
  }
  user.value = member;
  tab.value = 'tab-Edit Member';
};

onMounted(() => {
  store.dispatch(CLASS_REQUEST);
  store.dispatch(SHOP_REQUEST);
});

watch(tab, load_users);
watch(user, toggle);
</script>
<style lang="scss">
.admin-nav > .v-tabs-bar {
  height: fit-content;
}
.admin-nav .v-tabs-items {
  height: 100%;
  background: #2d2d2d;
}

[id='tab-Edit Characters'] .v-text-field__suffix {
  font-size: small;
}

.no-counter input::-webkit-outer-spin-button,
.no-counter input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
</style>
