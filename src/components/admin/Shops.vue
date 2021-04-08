<template>
  <div class="shop" style="width: 100%; height: 100%">
    <v-navigation-drawer v-model="drawer" clipped absolute>
      <v-tabs v-model="tab" class="elevation-2 edit-shop" dark grow style="height: 100%">
        <v-tab-item value="tab-Shops" style="height: 100%">
          <perfect-scrollbar>
            <v-list dense>
              <v-list-item
                link
                v-for="(i, index) in list"
                :key="index"
                @click="
                  shop = JSON.parse(JSON.stringify(i));
                  show_items = true;
                  show_form = true;
                  new_form = false;
                  form = 'Shop';
                  tab = 'tab-Items';
                  original = i.name;
                  selected = i.name;
                "
              >
                <v-list-item-content>
                  <v-list-item-title>{{ i.name }}</v-list-item-title>
                </v-list-item-content>
                <v-list-item-action>
                  <v-icon right>mdi-chevron-right</v-icon>
                </v-list-item-action>
              </v-list-item>
              <v-list-item
                link
                @click="
                  show_form = true;
                  newForm = true;
                  shop = {
                    name: '',
                    inventory: [],
                    visiblity: '',
                    currency: '',
                    image: '',
                  };
                  form = 'Shop';
                "
              >
                <v-list-item-content>
                  <v-list-item-title>Add New Shop</v-list-item-title>
                </v-list-item-content>
                <v-list-item-action>
                  <v-icon right>mdi-plus</v-icon>
                </v-list-item-action>
              </v-list-item>
              <v-list-item link @click="upload_shops()">
                <v-list-item-content>
                  <v-list-item-title>Upload Shops</v-list-item-title>
                </v-list-item-content>
                <v-list-item-action>
                  <v-icon right>mdi-upload</v-icon>
                </v-list-item-action>
              </v-list-item>
            </v-list>
          </perfect-scrollbar>
        </v-tab-item>
        <v-tab-item value="tab-Items" style="height: 100%">
          <perfect-scrollbar>
            <v-list dense>
              <v-list-item
                link
                @click="
                  show_items = false;
                  show_form = false;
                  tab = 'tab-Shops';
                "
              >
                <v-list-item-action>
                  <v-icon>mdi-chevron-left</v-icon>
                </v-list-item-action>
                <v-list-item-content>
                  <v-list-item-title>Go Back</v-list-item-title>
                </v-list-item-content>
              </v-list-item>
              <v-list-item
                link
                @click="
                  show_form = true;
                  newForm = false;
                  form = 'Shop';
                  original = shop.name;
                  selected === shop.name ? (selected = '') : (selected = shop.name);
                "
                :class="selected === shop.name ? 'v-list-item--active primary--text' : ''"
              >
                <v-list-item-content>
                  <v-list-item-title>{{ shop.name }}</v-list-item-title>
                </v-list-item-content>
              </v-list-item>
              <v-list-item
                link
                v-for="(i, index) in shop.inventory"
                :key="index"
                :class="'pl-8 ' + (selected === i.name ? 'v-list-item--active primary--text' : '')"
                @click="
                  show_form = true;
                  newForm = false;
                  item = JSON.parse(JSON.stringify(i));
                  item.shop = shop.name;
                  original = i.name;
                  form = 'Item';
                  selected === i.name ? (selected = '') : (selected = i.name);
                "
              >
                <v-list-item-action class="mr-1">
                  <v-icon small>mdi-subdirectory-arrow-right</v-icon>
                </v-list-item-action>
                <v-list-item-content>
                  <v-list-item-title>{{ i.name }}</v-list-item-title>
                </v-list-item-content>
              </v-list-item>
              <v-list-item
                link
                @click="
                  show_form = true;
                  newForm = true;
                  item = {
                    name: '',
                    description: '',
                    price: 0,
                    limit: 0,
                    image: '',
                    shop: shop.name,
                  };
                  form = 'Item';
                "
              >
                <v-list-item-content>
                  <v-list-item-title>Add New Item</v-list-item-title>
                </v-list-item-content>
                <v-list-item-action>
                  <v-icon right>mdi-plus</v-icon>
                </v-list-item-action>
              </v-list-item>
            </v-list>
          </perfect-scrollbar>
        </v-tab-item>
      </v-tabs>
    </v-navigation-drawer>

    <v-main style="padding: 0px 0px 0px 256px; height: 100%; background: #2d2d2d">
      <transition name="slide" mode="out-in">
        <v-container style="background: #2d2d2d" fluid fill-height v-if="show_form">
          <v-row justify="center" align="center" style="height: 100%; position: relative">
            <v-progress-circular indeterminate v-if="$store.getters.getShopStatus === 'loading'"></v-progress-circular>
            <v-card v-else class="pa-10" style="width: 70%; position: relative">
              <v-form class="pa-4" v-if="form === 'Shop'" style="width: 100%">
                <v-row justify="center" no-gutters>
                  <v-switch dense v-model="shop.hidden" label="Hide This Shop"></v-switch>
                </v-row>
                <v-text-field v-model="shop.name" label="Name" placeholder="Name" hint="Name" class="mb-6"></v-text-field>
                <v-text-field v-model="shop.visibility" label="Visibility" placeholder="Visibility" hint="Visibility" class="mb-6"></v-text-field>
                <v-select v-model="shop.currency" :items="currencies" label="Currency" hint="Currency" placeholder="Currency" class="mb-6"></v-select>
                <v-text-field
                  v-model="shop.image"
                  label="Image"
                  placeholder="Image"
                  hint="Image"
                  class="mb-6"
                  title="To be replaced with File Upload"
                ></v-text-field>
                <center>
                  <v-btn block color="primary" @click="submit('Shop')" :disabled="!shop.name || !shop.currency">
                    {{ newForm ? 'Add New Shop' : 'Update Shop' }}
                  </v-btn>
                  <br />
                  <v-btn block color="red" @click="dialog = { show: true, type: 'Shop' }" v-if="!newForm">Delete Shop</v-btn>
                </center>
              </v-form>
              <v-form class="px-4 py-2" v-else style="width: 100%">
                <v-row justify="center" no-gutters>
                  <v-switch dense v-model="item.veteran" label="Veteran Discount"></v-switch>
                  <!--v-switch dense v-model="item.hidden" label="Hide this Item"></v-switch-->
                </v-row>
                <v-text-field dense v-model="item.name" label="Name" placeholder="Name" class="mb-4"></v-text-field>
                <!--v-textarea dense rows="1" auto-grow v-model="item.description" label="Description" placeholder="Describe This Item"></v-textarea-->
                <div class="description-wrapper mb-6" style="position: relative">
                  <label
                    for="description"
                    class="v-label v-label--active theme--dark mb-4"
                    style="left: 0px; right: auto; position: absolute; transform: translate(-10px, -18px) scale(0.75)"
                  >
                    Description
                  </label>
                  <quill-editor ref="descriptionQuill" :options="quillOptions" v-model="item.description"></quill-editor>
                </div>
                <v-text-field dense v-model="item.price" label="Price" placeholder="0" type="Number"></v-text-field>
                <v-text-field dense v-model="item.limit" label="Limit" placeholder="0" type="Number"></v-text-field>
                <v-text-field dense v-model="item.image" label="Image" placeholder="Image" title="To be replaced with File Upload"></v-text-field>
                <v-text-field dense v-model="item.restriction" label="Restriction" placeholder="Restriction"></v-text-field>
                <center>
                  <v-btn block color="primary" @click="submit('Item')" :disabled="!item.name">
                    {{ newForm ? 'Add New Item' : 'Update Item' }}
                  </v-btn>
                  <br />
                  <v-btn block color="red" @click="dialog = { show: true, type: 'Item' }" v-if="!newForm">Delete Item</v-btn>
                </center>
              </v-form>
            </v-card>
          </v-row>
        </v-container>
      </transition>
    </v-main>

    <v-dialog v-model="dialog.show" width="400">
      <v-card>
        <v-card-title class="headline lighten-2" primary-title> Delete {{ dialog.type }} </v-card-title>
        <v-card-text> Are you sure you want to delete this {{ dialog.type }}? This cannot be undone. </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="red" text @click="dialog.type === 'Shop' ? deleteShop() : deleteItem()"> Delete </v-btn>
          <v-btn
            text
            @click="
              dialog = {
                show: false,
                type: '',
              }
            "
            >Cancel</v-btn
          >
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue';
import { SHOP_REQUEST, UPDATE_SHOP, CREATE_SHOP, UPDATE_SHOP_ITEM, CREATE_SHOP_ITEM, DELETE_SHOP, DELETE_SHOP_ITEM } from '@/store/actions/shops';
import { getStoreUtils } from '@/composables/store';
import { getUtils } from '@/composables/utils';
import { useStore } from 'vuex';
import Swal from 'sweetalert2';

export default defineComponent({
  setup() {
    const store = useStore();

    const { loading, sortedShops: list, upload_shops } = getStoreUtils();
    const { print } = getUtils();

    const drawer = ref(true);
    const drawer2 = ref(false);
    const shop = ref({
      name: '',
      inventory: [],
      visibility: '',
      currency: '',
      image: '',
    });
    const item = ref({
      name: '',
      description: '',
      price: 0,
      limit: 0,
      image: '',
      shop: '',
      restriction: '',
    });
    const currencies = ref(['Bits', 'Digitokens']);
    const show_form = ref(false);
    const newForm = ref(false);
    const dialog = ref({ show: false, type: '' });
    const form = ref('');
    const original = ref('');
    const show_items = ref(false);
    const tab = ref('tab-Shops');
    const selected = ref('');
    const quillOptions = ref({});

    const submit = (type: string) => {
      const fn = (stat: string) => {
        Swal.fire('Success', `${type} ${stat} Successfully.`, 'success').then(() => {
          selected.value = '';
          if (newForm.value) {
            if (type === 'Shop') shop.value = { name: '', inventory: [], visibility: '', currency: '', image: '' };
            else
              shop.value = list.value.find((shp: { name: string }) => shp.name === shop.value.name) || {
                name: '',
                inventory: [],
                visibility: '',
                currency: '',
                image: '',
              };
            newForm.value = false;
            show_form.value = false;
          } else {
            shop.value = list.value.find((shp: { name: string }) => shp.name === shop.value.name) || {
              name: '',
              inventory: [],
              visibility: '',
              currency: '',
              image: '',
            };
            if (type === 'Shop') original.value = shop.value.name;
            else original.value = item.value.name;
            item.value = { name: '', description: '', price: 0, limit: 0, image: '', shop: '', restriction: '' };
          }
        });
      };
      const name = original.value;
      if (type === 'Shop') {
        if (newForm.value) store.dispatch(CREATE_SHOP, shop.value).then(() => fn('Created'));
        else store.dispatch(UPDATE_SHOP, { shop: shop.value, name: name }).then(() => fn('Updated'));
      } else if (type === 'Item') {
        if (newForm.value) store.dispatch(CREATE_SHOP_ITEM, { shop: item.value.shop, item: item.value }).then(() => fn('Created'));
        else store.dispatch(UPDATE_SHOP_ITEM, { shop: item.value.shop, item: item.value, name: name }).then(() => fn('Updated'));
      }
    };

    const deleteShop = () => {
      store.dispatch(DELETE_SHOP, original.value).then(() => {
        dialog.value = { show: false, type: '' };
        tab.value = 'tab-Shops';
        shop.value = { name: '', inventory: [], visibility: '', currency: '', image: '' };
        show_form.value = false;
      });
    };

    const deleteItem = () => {
      store.dispatch(DELETE_SHOP_ITEM, { shop: item.value.shop, name: original.value }).then(() => {
        dialog.value = { show: false, type: '' };
        shop.value = list.value.find((shp: { name: string }) => shp.name === shop.value.name) || {
          name: '',
          inventory: [],
          visibility: '',
          currency: '',
          image: '',
        };
        show_form.value = false;
      });
    };

    onMounted(() => store.dispatch(SHOP_REQUEST));

    return {
      loading,
      list,
      upload_shops,
      print,
      drawer,
      drawer2,
      shop,
      item,
      currencies,
      show_form,
      newForm,
      dialog,
      form,
      original,
      show_items,
      tab,
      selected,
      quillOptions,
      submit,
      deleteShop,
      deleteItem,
    };
  },
});
</script>

<style lang="scss">
/* Enter and leave animations can use different */
/* durations and timing functions.              */
.slide-fade-enter-active {
  transition: all 0.3s ease;
}
.slide-fade-leave-active {
  transition: all 0.8s cubic-bezier(1, 0.5, 0.8, 1);
}
.slide-fade-enter, .slide-fade-leave-to
/* .slide-fade-leave-active below version 2.1.8 */ {
  transform: translateX(10px);
  opacity: 0;
}

.edit-shop .v-tabs-bar {
  height: fit-content;
}
.edit-shop .v-tabs-items {
  height: 100%;
}

.ql-editor {
  min-height: 100px;
}
</style>
