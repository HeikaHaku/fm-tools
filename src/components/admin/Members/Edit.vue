<template>
  <v-container fluid fill-height>
    <v-row align="center" justify="center">
      <v-tabs v-model="tab" class="elevation-2 admin-member-nav" dark grow style="height: 100%;">
        <v-tab href="#tab-Edit User">Edit User</v-tab>
        <v-tab href="#tab-Edit Characters">Edit Characters</v-tab>
        <!--v-tab href="#tab-Edit Inventory">Edit Inventory</v-tab-->
        <v-tab-item value="tab-Edit User" style="height: 100%;">
          <v-progress-circular indeterminate v-if="$store.getters.authStatus === 'loading'"></v-progress-circular>
          <v-card v-else class="pa-16">
            <v-form v-if="user">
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
              <v-data-table :headers="headers" :items="currencies" hide-default-header :hide-default-footer="currencies.length < 10">
                <template v-slot:[`item.currency`]="props">
                  <v-edit-dialog @save="save(props.item)" @cancel="cancel" @open="open(props.item)" @close="close">
                    {{ props.item.currency }}
                    {{ props.item.currency != originalCurrencies[props.item.name] ? '(Current: ' + originalCurrencies[props.item.name] + ')' : '' }}
                    <template v-slot:input>
                      <v-text-field class="no-counter" v-model="props.item.currency" label="Edit" type="number" min="0" autofocus single-line></v-text-field>
                    </template>
                  </v-edit-dialog>
                </template>
              </v-data-table>
              <v-btn block color="primary" class="w-74 my-4" @click="updateUser">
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
                      <v-list-item-title v-text="character.original.first + (character.original.last ? ' ' + character.original.last : '')"></v-list-item-title>
                    </v-list-item-content>
                  </template>
                  <v-list dense v-if="character.partners" style="height: 100%;">
                    <v-list-item link v-for="(partner, index) of character.partners" :key="index" @click="setupCharacter(partner, 'Partner', character)">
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
              <v-tabs v-model="characterTab" class="elevation-2" dark grow style="height: 100%;" v-if="!new_form">
                <v-tab href="#tab-Info" v-if="character.name.first">Info</v-tab>
                <v-tab href="#tab-Inventory" v-if="character.name.first">Inventory</v-tab>
                <v-tab-item value="tab-Info" class="pa-2">
                  <EditCharacter
                    v-if="user && user.characters && character"
                    :character="character"
                    :user="user"
                    :classes="classes"
                    :classNames="classNames"
                    :cls="[class1, class2, subclass1, subclass2]"
                    :new_form="new_form"
                    @classes="[class1, class2, subclass1, subclass2] = $event"
                    @setup="setupCharacter"
                    @edit="edit"
                    @reset="reset"
                    style="background-color: #2d2d2d;"
                  ></EditCharacter>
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
              <EditCharacter
                v-else-if="user && user.characters && character"
                :character="character"
                :user="user"
                :classes="classes"
                :classNames="classNames"
                :cls="[class1, class2, subclass1, subclass2]"
                :new_form="new_form"
                @classes="[class1, class2, subclass1, subclass2] = $event"
                @setup="setupCharacter"
                @edit="edit"
                @reset="reset"
                style="background-color: #2d2d2d;"
              ></EditCharacter>
              <!--/v-card-->
            </v-col>
          </v-row>
        </v-tab-item>
      </v-tabs>
    </v-row>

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
  </v-container>
</template>

<script lang="ts">
import { Vue, Component, Watch, Prop } from 'vue-property-decorator';
import { ADMIN_UPDATE_USER } from '@/store/actions/admin';
import { ROLE } from '@/models/nav';
import EditCharacter from './Character.vue';

@Component({ components: { EditCharacter } })
export default class EditMember extends Vue {
  item_dialog = { show: false, shop: Object, item: Object, num: 0, price: 0 };
  tab = 'tab-Main';
  characterTab = 'tab-Info';
  character: unknown = { name: { first: '', last: '' }, type: '', form_type: '', veteran: false };
  classes: {
    [name: string]: {
      description: string;
      subclasses: { name: string; description: string }[];
    };
  } = {};
  classNames: string[] = [];
  expanded = [];
  inventory: unknown[] = [];
  class1 = '';
  class2 = '';
  subclass1 = '';
  subclass2 = '';
  hybrid = true;
  new_form = false;
  @Prop() user!: unknown;
  @Prop() currencies!: { name: string; currency: number }[];
  @Prop() originalCurrencies!: { [name: string]: number };

  headers = [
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
    this.tab = '';
    this.character = { name: { first: '', last: '' }, type: '', form_type: '', veteran: false };
    this.$emit('reset');
  }

  resetForm(type: string, character?: { _id: string }): void {
    this.character = { name: { first: '', last: '' }, type: '', form_type: type, veteran: false, character_id: character?._id };
    (this.class1 = ''), (this.class2 = ''), (this.subclass1 = ''), (this.subclass2 = '');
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
    this.$emit('user', this.user);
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
      this.inventory.push({
        num: this.item_dialog.num,
        name: (item as { name: string }).name,
        description: (item as { description: string }).description,
        price: this.item_dialog.price * this.item_dialog.num,
      });
    }
    this.item_dialog = { show: false, shop: Object, item: Object, num: 0, price: 0 };
  }

  removeItem(item: { name: string }): void {
    (this.character as { inventory: { name: string }[] }).inventory = (this.character as { inventory: { name: string }[] }).inventory.filter(
      (itm) => itm.name !== item.name
    );
    this.setupInventory(null, item);
    this.$nextTick();
  }
}
</script>
