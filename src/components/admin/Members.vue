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
        <v-tabs v-model="tab" class="elevation-2 admin-nav px-16" dark grow style="height: 100%;">
          <v-tab-item value="tab-Find Member" style="height: 100%;">
            <FindMember @currencies="currencies = $event" @user="user = $event" @original="originalCurrencies = $event" @submit="tab = $event"></FindMember>
          </v-tab-item>
          <v-tab-item value="tab-Edit Member" style="height: 100%;">
            <EditMember :user="user" :currencies="currencies" :originalCurrencies="originalCurrencies" @reset="reset" @user="user = $event"></EditMember>
          </v-tab-item>
          <v-tab-item value="tab-Member List" style="height: 100%;">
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

<script lang="ts">
import { Vue, Component, Watch } from 'vue-property-decorator';
import { ADMIN_MEMBER_NAV } from '@/models/nav';
import { USER_REQUEST_ALL } from '@/store/actions/user';
import { CLASS_REQUEST } from '@/store/actions/classes';
import { SHOP_REQUEST } from '@/store/actions/shops';
import FindMember from './Members/Find.vue';
import EditMember from './Members/Edit.vue';

@Component({ components: { FindMember, EditMember } })
export default class EditMembers extends Vue {
  username = '';
  user: unknown = { name: '', email: '', role: '' };
  users: unknown[] = [];
  selected = '';
  nav = ADMIN_MEMBER_NAV;
  drawer = true;
  tab = '';

  item_dialog = { show: false, shop: Object, item: Object, num: 0, price: 0 };

  headers: unknown = [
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
  ];

  currencies: { name: string; currency: number }[] = [];
  originalCurrencies: { [name: string]: number } = {};

  reset(): void {
    this.tab = 'tab-Find Member';
    this.username = '';
    this.user = { name: '', email: '', role: '' };
  }

  @Watch('tab')
  load_users(): void {
    if (this.tab === 'tab-Member List')
      this.$store.dispatch(USER_REQUEST_ALL).then((users) => {
        this.users = users;
      });
    else this.users = [];
  }

  @Watch('user')
  toggle(): void {
    this.drawer = !(this.user && (this.user as { name: string }).name);
  }

  mounted(): void {
    this.$store.dispatch(CLASS_REQUEST); //.then(() => {});
    this.$store.dispatch(SHOP_REQUEST);
  }

  edit(member: Record<string, unknown>): void {
    this.currencies = [];
    this.originalCurrencies = {};
    for (const c of member.characters as { name: unknown; partners: { name: unknown }[] }[]) {
      (c as { original?: unknown }).original = JSON.parse(JSON.stringify(c.name));
      for (const p of c.partners) {
        (p as { original?: unknown }).original = JSON.parse(JSON.stringify(p.name));
      }
    }
    for (const c of Object.entries((member as { currencies: unknown[] }).currencies)) {
      this.currencies.push({
        name: (c[0] as string).charAt(0).toUpperCase() + (c[0] as string).slice(1),
        currency: c[1] as number,
      });
      this.originalCurrencies[(c[0] as string).charAt(0).toUpperCase() + (c[0] as string).slice(1)] = c[1] as number;
    }
    this.user = member;
    this.tab = 'tab-Edit Member';
  }

  print(...items: unknown[]): void {
    console.log(...items);
  }
}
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
