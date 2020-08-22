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
            <v-container fluid fill-height>
              <v-row align="center" justify="center">
                <v-progress-circular indeterminate v-if="$store.getters.authStatus === 'loading'"></v-progress-circular>
                <v-card v-else class="pa-16">
                  <v-form @submit.prevent="fetchUser">
                    <v-text-field v-model="username" id="username" class="mb-5" placeholder="Username" hint="Username" clearable> </v-text-field>
                    <v-btn block color="primary" class="w-74 my-4" type="submit" :disabled="!username">
                      Find Member
                    </v-btn>
                  </v-form>
                </v-card>
              </v-row>
            </v-container>
          </v-tab-item>
          <v-tab-item value="tab-Edit Member" style="height: 100%;">
            <v-container fluid fill-height>
              <v-row align="center" justify="center">
                <v-tabs v-model="memberTab" class="elevation-2 admin-member-nav" dark grow style="height: 100%;">
                  <v-tab href="#tab-Edit User">Edit User</v-tab>
                  <v-tab href="#tab-Edit Characters">Edit Characters</v-tab>
                  <!--v-tab href="#tab-Edit Inventory">Edit Inventory</v-tab-->
                  <v-tab-item value="tab-Edit User" style="height: 100%;">
                    <v-progress-circular indeterminate v-if="$store.getters.authStatus === 'loading'"></v-progress-circular>
                    <v-card v-else class="pa-16">
                      <v-form @submit.prevent="updateUser" v-if="user">
                        <v-text-field v-model="user.name" id="username" class="mb-5" placeholder="Username" hint="Username" readonly></v-text-field>
                        <v-text-field v-model="user.email" id="email" class="mb-5" placeholder="Email" hint="Email" readonly></v-text-field>
                        <v-select
                          v-model="user.role"
                          :items="roles"
                          id="Role"
                          class="mb-5"
                          placeholder="Member"
                          hint="Role"
                          :disabled="unAuth"
                          :readonly="unAuth"
                        ></v-select>
                        <v-divider></v-divider>
                        <center class="pt-2">Currency</center>
                        <v-data-table :headers="currencyHeaders" :items="currencies" hide-default-header :hide-default-footer="currencies.length < 10">
                          <template v-slot:[`item.currency`]="props">
                            <v-edit-dialog @save="save(props.item)" @cancel="cancel" @open="open(props.item)" @close="close">
                              {{ props.item.currency }}
                              {{ props.item.currency != originalCurrencies[props.item.name] ? '(Current: ' + originalCurrencies[props.item.name] + ')' : '' }}
                              <template v-slot:input>
                                <v-text-field
                                  class="no-counter"
                                  v-model="props.item.currency"
                                  label="Edit"
                                  type="number"
                                  min="0"
                                  autofocus
                                  single-line
                                ></v-text-field>
                              </template>
                            </v-edit-dialog>
                          </template>
                        </v-data-table>
                        <v-btn block color="primary" class="w-74 my-4" type="submit">
                          Update Member
                        </v-btn>
                      </v-form>
                      <v-btn block color="red" class="w-74 my-4" @click="reset">
                        Go Back
                      </v-btn>
                    </v-card>
                  </v-tab-item>
                  <v-tab-item value="tab-Edit Characters" style="height: 100%; background-color: #1e1e1e;">
                    <v-row align="start" justify="center" style="height: 100%;" no-gutters v-if="user && user.characters">
                      <v-col style="height: 100%;" cols="3">
                        <v-list dense style="height: 100%;">
                          <v-list-group
                            link
                            v-for="(character, index) of user.characters"
                            :key="index"
                            style="height: 100%;"
                            @click="setupCharacter(character, 'Character')"
                          >
                            <template v-slot:activator>
                              <v-list-item-content>
                                <v-list-item-title
                                  v-text="character.original.first + (character.original.last ? ' ' + character.original.last : '')"
                                ></v-list-item-title>
                              </v-list-item-content>
                            </template>
                            <v-list dense v-if="character.partners" style="height: 100%;">
                              <v-list-item
                                link
                                v-for="(partner, index) of character.partners"
                                :key="index"
                                @click="setupCharacter(partner, 'Partner', character)"
                              >
                                <v-list-item-action class="pl-2">
                                  <v-icon small left>mdi-subdirectory-arrow-right</v-icon>
                                </v-list-item-action>
                                <v-list-item-content>
                                  {{ partner.original.first + (partner.original.last ? ' ' + partner.original.last : '') }}
                                </v-list-item-content>
                              </v-list-item>
                              <v-list-item
                                link
                                dense
                                @click="
                                  new_form = true;
                                  resetForm('Partner', character);
                                "
                              >
                                <v-list-item-content class="pl-2">
                                  <v-list-item-title>Add New Partner</v-list-item-title>
                                </v-list-item-content>
                                <v-list-item-action>
                                  <v-icon right small>mdi-plus</v-icon>
                                </v-list-item-action>
                              </v-list-item>
                            </v-list>
                          </v-list-group>
                          <v-list-item
                            link
                            dense
                            @click="
                              new_form = true;
                              resetForm('Character');
                            "
                          >
                            <v-list-item-content>
                              <v-list-item-title>Add New Character</v-list-item-title>
                            </v-list-item-content>
                            <v-list-item-action>
                              <v-icon right small>mdi-plus</v-icon>
                            </v-list-item-action>
                          </v-list-item>
                        </v-list>
                      </v-col>
                      <v-col cols="9" class="pa-4">
                        <!--v-card class="pa-4"-->
                        <v-tabs v-model="characterTab" class="elevation-2" dark grow style="height: 100%;">
                          <v-tab href="#tab-Info" v-if="character.name.first">Info</v-tab>
                          <v-tab href="#tab-Inventory" v-if="character.name.first">Inventory</v-tab>
                          <v-tab-item value="tab-Info" class="pa-2">
                            <v-form class="pa-2" v-model="form" v-if="user && user.characters && character">
                              <v-row justify="center" no-gutters v-if="character.form_type === 'Character'">
                                <v-switch dense v-model="character.veteran" label="Veteran Character"></v-switch>
                              </v-row>
                              <v-text-field v-model="character.name.first" label="First Name" placeholder="Character's First Name" dense></v-text-field>
                              <v-text-field v-model="character.name.last" label="Surname" placeholder="Character's Last Name (Optional)" dense></v-text-field>
                              <v-select
                                dense
                                :items="['Human', 'Digimon']"
                                v-model="character.type"
                                label="Type of Character"
                                placeholder="Is this a Human or Digimon?"
                              ></v-select>
                              <v-select
                                dense
                                v-model="class1"
                                :items="classNames"
                                label="Class"
                                :required="classNames.length > 0"
                                v-if="classNames.length > 0"
                                :suffix="class1 ? classes[class1].description : ''"
                                @change="subclass1 = ''"
                              >
                              </v-select>
                              <v-select
                                dense
                                v-model="subclass1"
                                label="Subclass"
                                :items="classes[class1].subclasses"
                                item-text="name"
                                required
                                v-if="character.type === 'Human' && class1 && classes[class1].subclasses.length"
                                :suffix="subclass1 ? classes[class1].subclasses.find((obj) => obj.name === subclass1).description : ''"
                                autofocus
                                @change="subclass2 = subclass1 === subclass2 ? '' : subclass2"
                              ></v-select>
                              <v-select
                                dense
                                v-model="class2"
                                :items="classNames"
                                label="Second Class"
                                :required="hybrid"
                                v-if="character.type === 'Human' && hybrid && class1 && subclass1 && (edit || class2)"
                                :suffix="class2 ? classes[class2].description : ''"
                                @change="subclass2 = ''"
                              >
                              </v-select>
                              <v-select
                                dense
                                v-model="subclass2"
                                label="Second Subclass"
                                :items="classes[class2].subclasses.filter((obj) => obj.name !== subclass1)"
                                item-text="name"
                                required
                                v-if="character.type === 'Human' && hybrid && class2 && subclass1 && classes[class2].subclasses.length && (edit || subclass2)"
                                :suffix="subclass2 ? classes[class2].subclasses.find((obj) => obj.name === subclass2).description : ''"
                                autofocus
                              ></v-select>
                              <v-btn :disabled="invalid()" block @click="submit()" color="primary">Submit</v-btn>
                              <v-btn block color="red" class="w-74 my-4" @click="reset()">
                                Go Back
                              </v-btn>
                              <!--v-btn v-if="editCharacter && edit" block @click="dialog.show = true" color="red" class="mt-4">Delete</v-btn-->
                            </v-form>
                          </v-tab-item>
                          <v-tab-item value="tab-Inventory" v-if="character.name.first">
                            <v-data-table
                              style="border-radius: 0px;"
                              :headers="characterHeaders"
                              :items.sync="inventory"
                              single-expand
                              item-key="name"
                              :expanded.sync="expanded"
                              show-expand
                              :hide-default-footer="inventory.length < 10"
                            >
                              <template v-slot:[`item.remove`]="{ item }">
                                <v-btn icon color="red" @click="removeItem(item)"><v-icon>mdi-close</v-icon></v-btn>
                              </template>
                              <template v-slot:expanded-item="{ headers, item }">
                                <td :colspan="headers.length">{{ item.description }}</td>
                              </template>
                              <template v-slot:[`footer`]>
                                <v-row align="center" justify="space-around">
                                  <v-btn text dense @click="item_dialog = { show: true, shop: Object, item: Object, num: 0, price: 0 }">Add Item</v-btn>
                                  <v-btn text dense>Add Credit</v-btn>
                                  <v-btn text dense>Add Coupon</v-btn>
                                </v-row>
                              </template>
                            </v-data-table>
                          </v-tab-item>
                        </v-tabs>
                        <!--/v-card-->
                      </v-col>
                    </v-row>
                  </v-tab-item>
                </v-tabs>
              </v-row>
            </v-container>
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

    <v-dialog v-model="item_dialog.show" v-if="item_dialog.show" width="500">
      <v-card>
        <v-card-title class="headline lighten-2" primary-title>
          Add Item
        </v-card-title>
        <v-card-text>
          <v-form>
            <v-select v-model="item_dialog.shop" label="Shop" return-object :items="$store.getters.getShops" item-text="name"></v-select>
            <v-select
              v-model="item_dialog.item"
              v-if="Object.keys(item_dialog.shop).length"
              return-object
              :items="item_dialog.shop.inventory"
              item-text="name"
              label="Item"
              @change="
                item_dialog.price = item_dialog.item.price;
                item_dialog.num = 1;
              "
            ></v-select>
            <v-text-field
              v-model="item_dialog.num"
              v-if="Object.keys(item_dialog.item).length"
              type="number"
              label="Qty"
              class="no-counter"
              value="1"
              min="1"
              max="999"
            ></v-text-field>
            <v-text-field
              v-if="Object.keys(item_dialog.item).length"
              type="number"
              label="Price"
              class="no-counter"
              v-model="item_dialog.price"
              :value="character.veteran && item_dialog.item.veteran ? Math.round(item_dialog.item.price * 0.8) : item_dialog.item.price"
            ></v-text-field>
          </v-form>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="green" text @click="add_item">
            Submit
          </v-btn>
          <v-btn text @click="item_dialog = { show: false, shop: Object, item: Object, num: 0, price: 0 }">Cancel</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script lang="ts">
import { Vue, Component, Watch } from 'vue-property-decorator';
import {
  ADMIN_USER_REQUEST,
  ADMIN_UPDATE_USER,
  ADMIN_NEW_CHARACTER,
  ADMIN_UPDATE_CHARACTER,
  ADMIN_NEW_PARTNER,
  ADMIN_UPDATE_PARTNER,
} from '@/store/actions/admin';
import { ROLE, ADMIN_MEMBER_NAV } from '@/models/nav';
import { USER_REQUEST_ALL } from '@/store/actions/user';
import { CLASS_REQUEST } from '@/store/actions/classes';
import { SHOP_REQUEST } from '@/store/actions/shops';

@Component
export default class EditMembers extends Vue {
  username = '';
  user: unknown = { name: '', email: '', role: '' };
  users: unknown[] = [];
  character: unknown = { name: { first: '', last: '' }, type: '', form_type: '', veteran: false };
  classes: {
    [name: string]: {
      description: string;
      subclasses: { name: string; description: string }[];
    };
  } = {};
  classNames: string[] = [];
  selected = '';
  nav = ADMIN_MEMBER_NAV;
  drawer = true;
  drawer2 = true;
  tab = '';
  memberTab = 'tab-Main';
  characterTab = 'tab-Info';
  form = null;
  hybrid = true;
  new_form = false;

  item_dialog = { show: false, shop: Object, item: Object, num: 0, price: 0 };

  class1 = '';
  class2 = '';
  subclass1 = '';
  subclass2 = '';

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

  currencyHeaders: unknown = [
    {
      text: 'Qty',
      align: 'start',
      value: 'currency',
    },
    {
      text: 'Currency Name',
      align: 'end',
      value: 'name',
    },
  ];

  characterHeaders = [
    {
      text: 'Qty',
      align: 'start',
      value: 'num',
    },
    {
      text: 'Name',
      value: 'name',
    },
    /*{
      text: 'Description',
      sortable: false,
      value: 'description',
    },*/
    {
      text: 'Value',
      value: 'price',
    },
    {
      text: 'Remove',
      value: 'remove',
      align: 'center',
      sortable: false,
    },
    { text: '', value: 'data-table-expand' },
  ];

  expanded = [];
  currencies: { name: string; currency: number }[] = [];
  originalCurrencies: { [name: string]: number } = {};

  inventory: unknown[] = [];

  fetchUser(): void {
    this.$store
      .dispatch(ADMIN_USER_REQUEST, this.username)
      .then((resp) => {
        this.user = resp.data.user;
        for (const c of Object.entries((this.user as { currencies: unknown[] }).currencies)) {
          this.currencies.push({
            name: (c[0] as string).charAt(0).toUpperCase() + (c[0] as string).slice(1),
            currency: c[1] as number,
          });
          this.originalCurrencies[(c[0] as string).charAt(0).toUpperCase() + (c[0] as string).slice(1)] = c[1] as number;
        }
        this.memberTab = 'tab-Edit Member';
      })
      .catch(() => {
        this.$swal('Error', 'User Not Found.', 'error');
      });
  }

  updateUser(): void {
    for (const c of this.currencies) {
      (this.user as { currencies: unknown[] }).currencies[c.name.toLowerCase() as never] = c.currency;
    }
    this.$store.dispatch(ADMIN_UPDATE_USER, this.user).then(() => {
      this.$swal('Success', `Member ${(this.user as { name: string }).name} Updated Successfully.`, 'success').then(() => this.reset());
    });
  }

  roles = ['Member', 'Staff', 'Admin', 'Root'].filter((a: string) => {
    if (!this.$store.getters.isAuthenticated) return false;
    if (!a) return true;
    if (this.unAuth) return true;
    let role = this.$store.getters.getProfile.role || 'Staff';
    return ROLE[a as never] <= ROLE[role as never];
  });

  get unAuth(): boolean {
    if ((this.user as { role: string }).role === 'Root') return true;
    if (!this.$store.getters.isAuthenticated) return true;
    let role = this.$store.getters.getProfile.role;
    return ROLE[(this.user as { role: string }).role as never] > ROLE[role as never];
  }

  reset(): void {
    this.tab = 'tab-Find Member';
    this.username = '';
    this.memberTab = '';
    this.user = { name: '', email: '', role: '' };
  }

  resetForm(type: string, character?: { _id: string }): void {
    this.character = { name: { first: '', last: '' }, type: '', form_type: type, veteran: false, character_id: character?._id };
    (this.class1 = ''), (this.class2 = ''), (this.subclass1 = ''), (this.subclass2 = '');
  }

  @Watch('tab')
  load_users(): void {
    if (this.tab === 'tab-Member List')
      this.$store.dispatch(USER_REQUEST_ALL).then((users) => {
        this.users = users;
      });
    else this.users = [];
  }

  edit(member: Record<string, unknown>): void {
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

  removeItem(item: { name: string }): void {
    (this.character as { inventory: { name: string }[] }).inventory = (this.character as { inventory: { name: string }[] }).inventory.filter(
      (itm) => itm.name !== item.name
    );
    this.setupInventory(null, item);
    this.$nextTick();
  }

  @Watch('user')
  toggle(): void {
    this.drawer = !(this.user && (this.user as { name: string }).name);
  }

  @Watch('character.type')
  setupClasses(): void {
    this.classes = {};
    this.classNames = [];
    for (const c of [
      ...(this.$store.getters.getClasses as {
        name: string;
        type: string;
        description: string;
        hidden: boolean;
        subclasses: { name: string; description: string; hidden: boolean }[];
      }[]),
    ]) {
      if ((!c.hidden || ROLE[(this.me as { role: string }).role as never] >= ROLE['Staff' as never]) && c.type === (this.character as { type: string }).type) {
        this.classes[c.name] = {
          description: c.description,
          subclasses: c.subclasses.filter((subclass) => !subclass.hidden || ROLE[(this.me as { role: string }).role as never] >= ROLE['Staff' as never]),
        };
        this.classNames.push(c.name);
      } else continue;
    }
  }

  get me(): unknown {
    return this.$store.getters.getProfile;
  }

  submit(): void {
    (this.character as { classes: unknown[] }).classes = [];
    const class1 = {
      class: this.class1,
      subclass: this.subclass1 || undefined,
    };
    (this.character as { classes: unknown[] }).classes.push(class1);
    if (this.class2) {
      const class2 = {
        class: this.class2,
        subclass: this.subclass2 || undefined,
      };
      (this.character as { classes: unknown[] }).classes.push(class2);
    }
    if ((this.character as { form_type: string }).form_type === 'Character') {
      this.$store.dispatch(this.new_form ? ADMIN_NEW_CHARACTER : ADMIN_UPDATE_CHARACTER, { user: this.user, character: this.character }).then((data) => {
        this.edit(data.user);
        let character = (this.user as { characters: { _id: string }[] }).characters.find((character) => character._id === data.character._id);
        if (character) this.setupCharacter(character, 'Character');
        this.$swal('Success', `You have successfully ${this.new_form ? 'created a' : 'updated this'} Character`, 'success');
        /*let newF = this.new_form;
        this.setupCharacter(data.character, 'Character');
        if (newF) {
          (this.user as { characters: unknown[] }).characters.push(data.character);
        } else {
          let character = (this.user as { characters: { _id: string }[] }).characters.find((character) => character._id === data.charater._id);
          character = Object.assign(character, data.character);
          character;
        }*/
      });
    } else if ((this.character as { form_type: string }).form_type === 'Partner') {
      let character = (this.user as { characters: { _id: string }[] }).characters.find(
        (character) => character._id === (this.character as { character_id: string }).character_id
      );
      this.$store
        .dispatch(this.new_form ? ADMIN_NEW_PARTNER : ADMIN_UPDATE_PARTNER, { user: this.user, character: character, partner: this.character })
        .then((data) => {
          this.edit(data.user);
          let character = (this.user as { characters: { _id: string; partners: { _id: string }[] }[] }).characters.find(
            (character) => character._id === data.character._id
          );
          let partner;
          if (character) partner = character.partners.find((partner) => partner._id === data.partner._id);
          if (partner) this.setupCharacter(partner, 'Partner', character);
          this.$swal('Success', `You have successfully ${this.new_form ? 'created a' : 'updated this'} Partner`, 'success');
          /*let newF = this.new_form;
        let _id = (this.character as { character_id: string }).character_id;
        let character = (this.user as { characters: { _id: string; partners: unknown[] }[] }).characters.find((character) => character._id === _id);
        this.setupCharacter(data.partner, 'Partner');
        if (newF) {
          if (character) character.partners.push(data.partner);
        } else {
          let character = (this.user as { characters: { _id: string; partners: { _id: string }[] }[] }).characters.find((character) => character._id === _id);
          let partner;
          if (character) partner = character.partners.find((partner) => partner._id === data.partner._id);
          if (partner) partner = Object.assign(partner, data.partner);
        }
        (this.character as { character_id: string }).character_id = _id;*/
        });
    }
    /*this.$store.dispatch(this.editCharacter ? UPDATE_CHARACTER : NEW_CHARACTER, this.character).then((data) => {
      this.$store.commit(SET_EDIT_CHARACTER, data.character);
      this.setupCharacter();
      this.$emit('created');
    });*/
    //this.$store.commit(SET_ACTIVE_CHARACTER, null);
  }

  invalid(): boolean {
    const c = this.character as { name: { first: string; last?: string }; type: string };
    return !(c.name.first && c.type && c.type === 'Human' && this.class1 && this.subclass1) && !(c.name.first && c.type && c.type === 'Digimon');
  }

  mounted(): void {
    this.$store.dispatch(CLASS_REQUEST); //.then(() => {});
    this.$store.dispatch(SHOP_REQUEST);
  }

  setupCharacter(character: unknown, type: string, character_id?: { _id: string }): void {
    this.class1 = '';
    this.class2 = '';
    this.subclass1 = '';
    this.subclass2 = '';
    this.new_form = false;
    if (character) {
      this.character = character;
      //this.character = JSON.parse(JSON.stringify(character));
      (this.character as { form_type: string }).form_type = type;
      if (type === 'Partner' && character_id) {
        (this.character as { character_id: string }).character_id = character_id._id;
      } else if (type === 'Character') {
        this.setupInventory(character);
      }
      this.setupClasses();
      const c = this.character as { classes: { class: string; subclass?: string }[] };
      if (c.classes.length < 1) (this.class1 = ''), (this.class2 = ''), (this.subclass1 = ''), (this.subclass2 = '');
      else {
        (this.class1 = c.classes[0].class), (this.subclass1 = c.classes[0].subclass || '');
        if (c.classes.length > 1) (this.class2 = c.classes[1].class), (this.subclass2 = c.classes[1].subclass || '');
      }
    }
  }

  setupInventory(character: unknown = this.character, splice?: unknown): void {
    if (!splice) {
      let inv = [];
      for (const i of (character as { inventory: unknown[] }).inventory as {
        name: string;
        description: string;
        price: { base: number; adjusted: { quantity: number; paid: number }[] };
      }[]) {
        let sum = 0;
        let qty = 0;
        for (const item of i.price.adjusted) {
          sum += item.quantity * item.paid;
          qty += item.quantity;
        }

        inv.push({
          num: qty,
          name: i.name,
          description: i.description,
          price: sum,
        });
      }
      this.inventory = inv;
    } else {
      const index = this.inventory.indexOf(splice);
      this.inventory.splice(index, 1);
    }
  }

  save(item: { name: string; currency: number }): void {
    //console.log(item, typeof item.currency);
    item.currency = parseInt(item.currency + '');
    //let currency = this.currencies.find((currency) => currency.name === item.name);
    //if (currency) currency.currency = item.currency;
    return;
  }

  cancel(): void {
    return;
  }

  open(): void {
    return;
  }

  close(): void {
    return;
  }

  add_item(): void {
    let item = (this.character as { inventory: { name: string }[] }).inventory.find((item) => item.name === (this.item_dialog.item as { name: string }).name);
    if (item) {
      let it = (item as unknown) as { price: { base: number; adjusted: { quantity: number; paid: number }[] } };
      let num = 0;
      let added = false;
      for (const price of it.price.adjusted) {
        num += price.quantity;
        if (price.paid == this.item_dialog.price) (price.quantity += this.item_dialog.num), (added = true);
      }
      if (!added) it.price.adjusted.push({ paid: this.item_dialog.price, quantity: this.item_dialog.num }), (num += this.item_dialog.num);
      if (num > 999) {
        let i = it.price.adjusted.find((item) => item.paid === this.item_dialog.price);
        if (i) i.quantity -= num - 999;
      }
      let inv = this.inventory.find((itm) => (itm as { name: string }).name === item?.name);
      if (inv) {
        let i = it.price.adjusted.find((item) => item.paid === this.item_dialog.price);
        if (i) {
          (inv as { num: number }).num += this.item_dialog.num;
          (inv as { price: number }).price += this.item_dialog.num * this.item_dialog.price;
        }
      }
    } else {
      let it = (this.item_dialog.item as unknown) as { name: string; description: string; price: number; image: string; restriction: string };
      let item = {
        name: it.name,
        description: it.description,
        price: {
          base: it.price,
          adjusted: [{ paid: this.item_dialog.price, quantity: this.item_dialog.num }],
          currency: ((this.item_dialog.shop as unknown) as { currency: string }).currency,
          image: it.image,
          restriction: it.restriction,
        },
      };
      (this.character as { inventory: unknown[] }).inventory.push(item);
      console.log(this.item_dialog);
      this.inventory.push({
        num: this.item_dialog.num,
        name: (item as { name: string }).name,
        description: (item as { description: string }).description,
        price: this.item_dialog.price * this.item_dialog.num,
      });
    }
    this.item_dialog = { show: false, shop: Object, item: Object, num: 0, price: 0 };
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
