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
          v-model:expanded="expanded"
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
import { defineComponent, ref, watch, onMounted, computed } from 'vue';
import { UPDATE_CHARACTER, NEW_CHARACTER, DELETE_CHARACTER, SELL_ITEM } from '@/store/actions/characters';
import { CLASS_REQUEST } from '@/store/actions/classes';
import { TO_INVENTORY } from '@/store/actions/nav';
import { Classes, getStoreUtils } from '@/composables/store';
import { Character } from './NewCharacter.vue';
import { useStore } from 'vuex';
import { useRoute } from 'vue-router';

export default defineComponent({
  setup(_, { emit }) {
    const store = useStore();
    const route = useRoute();

    const { editCharacter, setupClasses, activeCharacter: me, setEditCharacter, profileTab, setCharacter } = getStoreUtils();

    const form = ref(null);
    const edit = ref(false);
    const character = ref({} as Character);
    const classes = ref({} as Classes);
    const classNames = ref([] as string[]);
    const [class1, class2, subclass1, subclass2] = [ref(''), ref(''), ref(''), ref('')];
    const hybrid = ref(true);
    const dialog = ref({ show: false });
    const sell_dialog = ref({ show: false, item: null, num: 0 });
    const tab = ref('tab-Info');
    const expanded = ref([]);
    const headers = ref([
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
    ]);

    const priceHeaders = ref([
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
    ]);

    const editorOptions = ref({
      readOnly: true,
      modules: {
        toolbar: false,
      },
      theme: 'bubble',
    });

    const inventory = computed(() => {
      let inv = [];
      for (const i of editCharacter.value.inventory) {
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

        return inv;
      }
    });

    const prices = (item: { price: { adjusted: any; currency: any }; name: any }, currency: any) => {
      let prices: { paid: any; num: any; total: number; currency: any; name: any }[] = [];
      if (!item) return prices;
      for (const i of item.price.adjusted)
        prices.push({ paid: i.paid, num: i.quantity, total: i.paid * i.quantity, currency: item.price.currency, name: item.name });
      return prices;
    };

    const submit = () => {
      character.value.classes = [];
      const cls1 = {
        class: class1.value,
        subclass: subclass1.value || undefined,
      };
      character.value.classes.push(cls1);
      if (class2.value) {
        const cls2 = {
          class: class2.value,
          subclass: subclass2.value || undefined,
        };
        character.value.classes.push(cls2);
      }
      store.dispatch(editCharacter.value ? UPDATE_CHARACTER : NEW_CHARACTER, character.value).then((data) => {
        setEditCharacter(data.character);
        setupCharacter();
        emit('created');
      });
    };

    const invalid = () =>
      !(character.value.name.first && character.value.type && character.value.type === 'Human' && class1.value && subclass1.value) &&
      !(character.value.name.first && character.value.type && character.value.type === 'Digimon');

    const changeTab = () => {
      if (profileTab.value) tab.value = profileTab.value;
    };

    const setupNewCharacter = () => {
      if (!editCharacter.value) {
        edit.value = true;
        character.value = { name: { first: '', last: '' }, type: '', classes: [] };
        [class1.value, class2.value, subclass1.value, subclass2.value] = ['', '', '', ''];
      } else setupCharacter();
    };

    const setupCharacter = () => {
      [class1.value, class2.value, subclass1.value, subclass2.value] = ['', '', '', ''];
      if (!profileTab.value) store.commit(TO_INVENTORY, 'tab-Info');
      if (editCharacter.value) {
        edit.value = false;
        character.value = JSON.parse(JSON.stringify(editCharacter.value));
        const c = character.value;
        if (c.classes.length < 1) [class1.value, class2.value, subclass1.value, subclass2.value] = ['', '', '', ''];
        else {
          [class1.value, subclass1.value] = [c.classes[0].class, c.classes[0].subclass || ''];
          if (c.classes.length > 1) [class2.value, subclass2.value] = [c.classes[1].class, c.classes[1].subclass || ''];
        }
      } else setupNewCharacter();
    };

    const deleteCharacter = () => {
      store.dispatch(DELETE_CHARACTER, character.value).then(() => {
        dialog.value.show = false;
        if (me.value._id === character.value._id) setCharacter(null);
        setEditCharacter(null);
        emit('deleted');
      });
    };

    const sell = () => {
      const item = sell_dialog.value.item as any;
      if (!item) return;
      store
        .dispatch(SELL_ITEM, {
          character: character.value._id || '',
          item: item?.name || '',
          quantity: sell_dialog.value.num,
          price: item?.paid || 0,
        })
        .then((data) => {
          character.value = data.character;
          setEditCharacter(data.character);
          if (me.value._id === data.character._id) setCharacter(data.character);
          sell_dialog.value = { show: false, item: null, num: 0 };
        });
    };

    onMounted(() => {
      store.dispatch(CLASS_REQUEST).then(() => {
        const { classes: cls, classNames: clsN } = setupClasses(character);
        classes.value = cls.value;
        classNames.value = clsN.value;
        let _tab = route.params['_tab'];
        if (_tab) tab.value = _tab as string;
        store.commit(TO_INVENTORY, '');
      });
    });

    watch(
      () => character.value.type,
      () => {
        const { classes: cls, classNames: clsN } = setupClasses(character);
        classes.value = cls.value;
        classNames.value = clsN.value;
      }
    );
    watch(profileTab, changeTab);
    watch(editCharacter, setupNewCharacter);

    return {
      me,
      form,
      edit,
      character,
      classes,
      classNames,
      class1,
      class2,
      subclass1,
      subclass2,
      hybrid,
      dialog,
      sell_dialog,
      tab,
      expanded,
      headers,
      priceHeaders,
      editorOptions,
      inventory,
      prices,
      submit,
      invalid,
      changeTab,
      setupNewCharacter,
      setupCharacter,
      deleteCharacter,
      sell,
    };
  },
});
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
