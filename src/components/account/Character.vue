<template>
  <v-row align="center" justify="center" no-gutters>
    <v-tabs v-model="tab" class="pa-8 elevation-2" dark grow style="height: 100%">
      <v-tab href="#tab-Info" @click="$store.commit('TO_INVENTORY', '')">Info</v-tab>
      <v-tab href="#tab-Inventory" @click="$store.commit('TO_INVENTORY', '')">Inventory</v-tab>
      <v-tab-item value="tab-Info">
        <v-card class="pa-4 elevation-2">
          <v-row align="center" justify="center">
            <center>
              <v-switch v-if="editCharacter" v-model="edit" label="Edit" @change="!edit ? setupCharacter() : false"></v-switch>
            </center>
          </v-row>
          <v-form v-model="form" style="min-width: 800px">
            <v-text-field
              :disabled="!edit"
              :readonly="!edit"
              v-model="character.name.first"
              label="First Name"
              placeholder="Character's First Name"
            ></v-text-field>
            <v-text-field
              :disabled="!edit"
              :readonly="!edit"
              v-model="character.name.last"
              label="Surname"
              placeholder="Character's Last Name (Optional)"
            ></v-text-field>
            <v-select
              :disabled="!edit"
              :readonly="!edit"
              :items="['Human', 'Digimon']"
              v-model="character.type"
              label="Type of Character"
              placeholder="Is this a Human or Digimon?"
            ></v-select>
            <v-select
              :disabled="!edit"
              :readonly="!edit"
              v-model="class1"
              :items="classNames"
              label="Class"
              hint="Are you a Tamer, Hunter or Summoner? For more information about classes, please check the class information."
              :required="classNames.length > 0"
              v-if="classNames.length > 0"
              :suffix="class1 ? classes[class1].description : ''"
              @change="subclass1 = ''"
            >
            </v-select>
            <v-select
              :disabled="!edit"
              :readonly="!edit"
              v-model="subclass1"
              label="Subclass"
              :items="classes[class1].subclasses"
              item-text="name"
              :hint="`Please specify the evolution method your 
              ${class1}
               will be starting out with.`"
              required
              v-if="character.type === 'Human' && class1 && classes[class1].subclasses.length"
              :suffix="subclass1 ? classes[class1].subclasses.find((obj) => obj.name === subclass1).description : ''"
              autofocus
              @change="subclass2 = subclass1 === subclass2 ? '' : subclass2"
            ></v-select>
            <v-select
              :disabled="!edit"
              :readonly="!edit"
              v-model="class2"
              :items="classNames"
              label="Second Class"
              hint="Are you a Tamer, Hunter or Summoner? For more information about classes, please check the class information."
              :required="hybrid"
              v-if="character.type === 'Human' && hybrid && class1 && subclass1 && (edit || class2)"
              :suffix="class2 ? classes[class2].description : ''"
              @change="subclass2 = ''"
            >
            </v-select>
            <v-select
              :disabled="!edit"
              :readonly="!edit"
              v-model="subclass2"
              label="Second Subclass"
              :items="classes[class2].subclasses.filter((obj) => obj.name !== subclass1)"
              item-text="name"
              :hint="`Please specify the evolution method your ${class1}/${class2}
               will be starting out with.`"
              required
              v-if="character.type === 'Human' && hybrid && class2 && subclass1 && classes[class2].subclasses.length && (edit || subclass2)"
              :suffix="subclass2 ? classes[class2].subclasses.find((obj) => obj.name === subclass2).description : ''"
              autofocus
            ></v-select>
            <v-btn v-if="edit" :disabled="invalid()" block @click="submit()" color="primary">Submit</v-btn>
            <v-btn v-if="editCharacter && edit" block @click="dialog.show = true" color="red" class="mt-4">Delete</v-btn>
          </v-form>
        </v-card>
      </v-tab-item>
      <v-tab-item value="tab-Inventory" v-if="editCharacter">
        <v-data-table
          :headers="headers"
          :items="inventory"
          single-expand
          item-key="name"
          :expanded.sync="expanded"
          show-expand
          :hide-default-footer="inventory.length < 10"
        >
          <template v-slot:expanded-item="{ headers, item }">
            <td :colspan="headers.length" class="pb-4">
              <v-data-table :headers="priceHeaders" :items="prices(item.item)" item-key="paid" :hide-default-footer="prices.length < 10">
                <template v-slot:[`item.sell`]="{ item }">
                  <v-btn icon color="green" @click="sell_dialog = { show: true, item: item, num: 1 }"><v-icon>mdi-cash</v-icon></v-btn>
                </template>
              </v-data-table>
              <v-divider class="mb-4"></v-divider>
              <quill-editor
                id="description"
                class="pa-0 my-2"
                v-model="item.description"
                ref="descriptionQuill"
                disabled
                :options="editorOptions"
              ></quill-editor>
            </td>
          </template>
        </v-data-table>
      </v-tab-item>
    </v-tabs>

    <v-dialog v-model="dialog.show" width="500">
      <v-card>
        <v-card-title class="headline lighten-2" primary-title> Delete Character </v-card-title>
        <v-card-text>
          Are you sure you want to delete this character?
          <br />
          This cannot be undone, and will also delete your EP and Partners.
          <br />
          Make sure to record this data before you delete this character.
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="red" text @click="deleteCharacter()"> Delete </v-btn>
          <v-btn text @click="dialog.show = false">Cancel</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog v-model="sell_dialog.show" v-if="sell_dialog.show" width="500">
      <v-card>
        <v-card-title class="headline lighten-2" primary-title> Sell {{ sell_dialog.item.name }} </v-card-title>
        <v-card-text>
          <v-text-field
            v-model="sell_dialog.num"
            min="1"
            :max="sell_dialog.item.num"
            label="Number to Sell"
            type="number"
            class="no-counter mb-4"
          ></v-text-field>
          You will receive {{ `${sell_dialog.num * sell_dialog.item.paid} ${sell_dialog.item.currency} for this transaction.` }}
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="green" text @click="sell"> Sell </v-btn>
          <v-btn text @click="sell_dialog.show = false">Cancel</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-row>
</template>

<script lang="ts">
import { Vue, Component, Watch } from 'vue-property-decorator';
import { UPDATE_CHARACTER, SET_EDIT_CHARACTER, NEW_CHARACTER, DELETE_CHARACTER, SELL_ITEM, SET_ACTIVE_CHARACTER } from '@/store/actions/characters';
import { CLASS_REQUEST } from '@/store/actions/classes';
import { ROLE } from '@/models/nav';
import { TO_INVENTORY } from '@/store/actions/nav';

@Component
export default class Character extends Vue {
  form = null;
  edit = false;
  character: unknown = { name: { first: '', last: '' }, type: '' };
  classes: {
    [name: string]: {
      description: string;
      subclasses: { name: string; description: string }[];
    };
  } = {};
  classNames: string[] = [];
  class1 = '';
  class2 = '';
  subclass1 = '';
  subclass2 = '';
  hybrid = true;
  dialog = { show: false };
  sell_dialog = { show: false, item: null, num: 0 };
  tab = 'tab-Info';
  expanded = [];

  headers = [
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
    { text: '', value: 'data-table-expand' },
  ];

  priceHeaders = [
    {
      text: 'Amount Paid',
      align: 'start',
      value: 'paid',
    },
    {
      text: 'Quantity',
      value: 'num',
    },
    /*{
      text: 'Description',
      sortable: false,
      value: 'description',
    },*/
    {
      text: 'Value',
      value: 'total',
    },
    {
      text: 'Sell',
      value: 'sell',
      align: 'center',
      sortable: false,
    },
  ];

  editorOptions = {
    readOnly: true,
    modules: {
      toolbar: false,
    },
    theme: 'bubble',
  };

  get inventory(): unknown {
    let inv = [];
    for (const i of (this.editCharacter as { inventory: unknown[] }).inventory as {
      name: string;
      description: string;
      price: { adjusted: { quantity: number; paid: number }[] };
    }[]) {
      //console.log(i);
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
        item: i,
      });
    }
    return inv;
  }

  prices(item: { name: string; price: { base: number; adjusted: { paid: number; quantity: number }[]; currency: string } }): unknown[] {
    //console.log(item);
    let prices: unknown[] = [];
    if (!item) return prices;
    for (const i of item.price.adjusted) {
      prices.push({ paid: i.paid, num: i.quantity, total: i.paid * i.quantity, currency: item.price.currency, name: item.name });
    }
    //console.log(prices);
    return prices;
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

  get editCharacter(): unknown {
    return this.$store.getters.getEditCharacter;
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
    this.$store.dispatch(this.editCharacter ? UPDATE_CHARACTER : NEW_CHARACTER, this.character).then((data) => {
      this.$store.commit(SET_EDIT_CHARACTER, data.character);
      this.setupCharacter();
      this.$emit('created');
    });
    //this.$store.commit(SET_ACTIVE_CHARACTER, null);
  }

  invalid(): boolean {
    const c = this.character as { name: { first: string; last?: string }; type: string };
    return !(c.name.first && c.type && c.type === 'Human' && this.class1 && this.subclass1) && !(c.name.first && c.type && c.type === 'Digimon');
  }

  mounted(): void {
    this.$store.dispatch(CLASS_REQUEST).then(() => {
      this.setupClasses();
      this.setupCharacter();
      //console.log('Mounted', this._tab, this.$route.params);
      let _tab = this.$route.params['_tab'];
      if (_tab) this.tab = _tab;
      this.$store.commit(TO_INVENTORY, '');
    });
  }

  @Watch('$store.getters.getProfileTab')
  changeTab(): void {
    if (this.$store.getters.getProfileTab) this.tab = this.$store.getters.getProfileTab;
  }

  @Watch('editCharacter')
  setupNewCharacter(): void {
    if (!this.editCharacter) {
      this.edit = true;
      this.character = { name: { first: '', last: '' }, type: '' };
      this.class1 = '';
      this.class2 = '';
      this.subclass1 = '';
      this.subclass2 = '';
    } else this.setupCharacter();
  }

  setupCharacter(): void {
    this.class1 = '';
    this.class2 = '';
    this.subclass1 = '';
    this.subclass2 = '';
    //this.tab = 'tab-Info';
    if (!this.$store.getters.getProfileTab) this.$store.commit(TO_INVENTORY, 'tab-Info');
    if (this.editCharacter) {
      this.edit = false;
      this.character = JSON.parse(JSON.stringify(this.editCharacter));
      const c = this.character as { classes: { class: string; subclass?: string }[] };
      if (c.classes.length < 1) (this.class1 = ''), (this.class2 = ''), (this.subclass1 = ''), (this.subclass2 = '');
      else {
        (this.class1 = c.classes[0].class), (this.subclass1 = c.classes[0].subclass || '');
        if (c.classes.length > 1) (this.class2 = c.classes[1].class), (this.subclass2 = c.classes[1].subclass || '');
      }
    } else this.setupNewCharacter();
  }

  deleteCharacter(): void {
    this.$store.dispatch(DELETE_CHARACTER, this.character).then(() => {
      this.dialog.show = false;
      if (this.$store.getters.getCharacter._id === (this.character as { _id: string })._id) this.$store.commit(SET_ACTIVE_CHARACTER, null);
      this.$store.commit(SET_EDIT_CHARACTER, null);
      //if (this.$store.getters.getCharacter._id === data.character._id) this.$store.commit(SET_ACTIVE_CHARACTER, data.character);
      this.$emit('deleted');
    });
  }

  sell(): void {
    const item = (this.sell_dialog.item as unknown) as { name: unknown; num: number; paid: number };
    //console.log(item);
    this.$store
      .dispatch(SELL_ITEM, {
        character: (this.character as { _id: string })._id,
        item: item.name,
        quantity: this.sell_dialog.num,
        price: item.paid,
      })
      .then((data) => {
        //item.num -= this.sell_dialog.num;
        this.character = data.character;
        this.$store.commit(SET_EDIT_CHARACTER, data.character);
        if (this.$store.getters.getCharacter._id === data.character._id) this.$store.commit(SET_ACTIVE_CHARACTER, data.character);
        this.sell_dialog = { show: false, item: null, num: 0 };
      });
  }
}
</script>

<style lang="scss">
#description .ql-editor {
  padding: 1px;
  font-size: 14px;
}

.v-main.shop-inventory {
  padding-left: 0px !important;

  .v-main__wrap {
    padding-left: var(--padding-left) !important;
  }
}

.no-counter input::-webkit-outer-spin-button,
.no-counter input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
</style>
