<template>
  <v-dialog
    class="max-w-[1148px] h-full"
    :scrollable="false"
    v-model="open"
    @after-leave="reset"
  >
    <template #activator="{ props: dialogProps }">
      <v-btn
        color="secondary"
        class="text-xs"
        icon="mdi-account-edit"
        variant="plain"
        density="compact"
        v-bind="dialogProps"
      />
    </template>

    <v-card class="h-fit w-[1100px] place-self-center pa-4">
      <v-card-title class="text-lg font-semibold text-center text-wrap">
        Edit Characters &mdash; {{ user.name }}
      </v-card-title>
      <v-divider class="mb-2" />

      <v-card-text class="w-full h-full relative">
        <div class="flex gap-4 w-full h-full absolute top-0 left-0">
          <div class="overflow-y-auto min-w-35">
            <v-list class="w-full pt-0" base-color="blue-lighten-2">
              <v-list-subheader>Characters</v-list-subheader>
              <v-list-item
                v-for="character in characters"
                :key="character._id"
                variant="tonal"
                :value="character._id"
                class="mb-2 rounded-md!"
                :active="activeCharacter?._id === character._id"
                @click="activeCharacter = character"
              >
                {{ character.name.first }}
                {{ character.name.last ? character.name.last : '' }}
              </v-list-item>
            </v-list>
          </div>

          <v-divider vertical class="mx-2" />

          <div class="flex-grow flex flex-col">
            <v-tabs
              v-if="activeCharacter && isMainCharacter(activeCharacter)"
              class="mb-4"
              color="blue-lighten-2"
              background-color="blue-lighten-3"
              v-model="tab"
            >
              <v-tab value="character">Character</v-tab>
              <v-tab value="inventory">Inventory</v-tab>
            </v-tabs>

            <v-tabs-window class="flex-grow" v-model="tab">
              <v-tabs-window-item value="character">
                <FormCharacter
                  v-if="activeCharacter"
                  :edit="true"
                  :classes="classes ?? []"
                  v-model:character="activeCharacter"
                  @submit="updateCharacter"
                >
                  <template
                    #extra-fields
                    v-if="isMainCharacter(activeCharacter)"
                  >
                    <v-row dense>
                      <v-col cols="12" md="6">
                        <v-number-input
                          label="EP"
                          control-variant="stacked"
                          hide-details
                          v-model="activeCharacter.ep"
                        />
                      </v-col>

                      <v-col cols="12" md="6">
                        <v-select
                          :items="runtimeTypes.Board"
                          label="Veteran"
                          clearable
                          persistent-clear
                          hide-details
                          @update:model-value="updateVeteran($event)"
                        />
                      </v-col>
                    </v-row>
                  </template>

                  <template #extra-actions>
                    <v-row dense justify="center">
                      <v-col
                        cols="12"
                        md="12"
                        justify="center"
                        class="text-center"
                      >
                        <ModalAdminUserDeleteCharacter
                          :active-character="activeCharacter"
                          :user="user"
                          @close="emit('close')"
                        />
                      </v-col>
                    </v-row>
                  </template>
                </FormCharacter>
              </v-tabs-window-item>

              <v-tabs-window-item
                value="inventory"
                class="flex-grow h-full overflow-hidden w-full gap-6 flex flex-col"
              >
                <v-data-table
                  :items="activeInventory"
                  :headers="[
                    { title: 'Name', key: 'name' },
                    { title: 'Limit', key: 'limit' },
                    { title: 'Quantity', key: 'quantity' },
                  ]"
                  fixed-header
                  items-per-page="-1"
                  hover
                  class="overflow-y-auto flex-grow"
                >
                  <template #[`item.quantity`]="{ item }">
                    <v-number-input
                      control-variant="stacked"
                      hide-details
                      density="compact"
                      v-model="quantities[item._id!]!.quantity"
                    />
                  </template>
                </v-data-table>

                <div class="flex justify-between items-center gap-4">
                  <v-autocomplete
                    :items="items"
                    label="Add Item"
                    return-object
                    item-title="item.name"
                    hide-details
                    density="comfortable"
                    :list-props="{
                      bgColor: 'grey-darken-3',
                    }"
                    v-model="activeItem"
                  />

                  <v-btn
                    prepend-icon="mdi-plus"
                    :disabled="!activeItem"
                    @click="addItem"
                  >
                    Add Item
                  </v-btn>
                </div>

                <v-btn prepend-icon="mdi-account-edit" @click="updateCharacter">
                  Update Character
                </v-btn>
              </v-tabs-window-item>
            </v-tabs-window>
          </div>

          <v-divider vertical class="mx-2" />

          <div class="overflow-y-auto min-w-35">
            <v-list
              class="w-full pt-0 overflow-y-auto"
              base-color="blue-lighten-2"
              :selected="[activeCharacter?._id]"
            >
              <v-list-subheader>Partners</v-list-subheader>
              <v-list-item
                v-for="partner in partners"
                :key="partner._id"
                variant="tonal"
                :value="partner._id"
                class="mb-2 rounded-md!"
                :active="activeCharacter?._id === partner._id"
                @click="activeCharacter = partner"
              >
                {{ partner.name.first }}
                {{ partner.name.last ? partner.name.last : '' }}
              </v-list-item>
            </v-list>
          </div>
        </div>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
  import { isMainCharacter } from '~~/shared/type-guards';

  const store = useUserStore();
  const classStore = useClassStore();
  const shopStore = useShopStore();

  const props = defineProps<{
    user: User;
  }>();

  const emit = defineEmits<{
    (e: 'close'): void;
  }>();

  const open = ref(false);

  type ItemCurrency = { item: Item; currency: Currency };

  const activeItem = ref<ItemCurrency>();

  const active = ref<User>(JSON.parse(JSON.stringify(props.user)));

  const activeCharacter = ref<Character | Partner>();

  watch(activeCharacter, () => (tab.value = 'character'));

  const tab = ref<'character' | 'inventory'>('character');

  const characters = computed(() => active.value.characters ?? []);
  const partners = computed(() =>
    characters.value.flatMap((c) => c.partners ?? []),
  );

  watch(
    () => props.user,
    () => reset(),
    { deep: true },
  );

  const collator = new Intl.Collator(undefined, {
    numeric: true,
    sensitivity: 'base',
  });

  const { data: classes } = await classStore.fetchAll();

  const { data: shops } = await shopStore.fetchAll();

  const items = computed(() => {
    if (!activeCharacter.value || !isMainCharacter(activeCharacter.value))
      return [];

    return (
      shops.value?.items
        .flatMap((s) =>
          s.categories.flatMap((c) =>
            c.items
              .filter(
                (i) =>
                  !(activeCharacter.value as Character).inventory.some(
                    (invItem) => invItem.name === i.name,
                  ),
              )
              .map((item) => ({ item, currency: s.currency })),
          ),
        )
        .toSorted((a, b) => collator.compare(a.item.name, b.item.name)) ?? []
    );
  });

  const activeInventory = computed(() => {
    if (!activeCharacter.value || !isMainCharacter(activeCharacter.value))
      return [];

    return (activeCharacter.value as Character).inventory.toSorted((a, b) =>
      collator.compare(a.name, b.name),
    );
  });

  watch(items, () => console.log('Items updated:', items.value));

  function reset() {
    active.value = JSON.parse(JSON.stringify(props.user));
  }

  function updateVeteran(board: Board | null) {
    if (!activeCharacter.value || !isMainCharacter(activeCharacter.value))
      return;

    activeCharacter.value.veteran = board
      ? { value: true, from: board }
      : { value: false };
  }

  type Quantity = { [id: string]: { quantity: number; basePrice: number } };

  const quantities = ref<Quantity>({});

  watch(activeCharacter, () => {
    if (!activeCharacter.value || !isMainCharacter(activeCharacter.value))
      return;

    quantities.value = activeCharacter.value.inventory.reduce((acc, item) => {
      const basePrice =
        shops.value?.items
          .flatMap((s) => s.categories)
          .flatMap((c) => c.items)
          .find((i) => i.name === item.name)?.price ?? item.price.base;

      acc[item._id!] = {
        quantity: item.price.adjusted.reduce(
          (acc, curr) => acc + curr.quantity,
          0,
        ),
        basePrice,
      };
      return acc;
    }, {} as Quantity);
  });

  function addItem() {
    if (!activeCharacter.value || !isMainCharacter(activeCharacter.value))
      return;

    const item = activeItem.value?.item;
    const currency = activeItem.value?.currency;

    if (!item || !currency) return;

    activeCharacter.value.inventory.push({
      ...item,
      veteran: item.veteran ?? false,
      price: {
        base: item.price,
        adjusted: [{ quantity: 1, price: item.price }],
        currency,
      },
    });

    quantities.value[item._id!] = { quantity: 1, basePrice: item.price };

    activeItem.value = undefined;
  }

  async function updateCharacter() {
    const character = activeCharacter.value;
    if (!character) return;

    if (isMainCharacter(character)) {
      const { error } = await store.updateCharacter(
        active.value._id!,
        character,
        quantities.value,
      );

      if (error.value) {
        console.error('Failed to update character:', error.value);
        return;
      }
    } else {
      const charId = active.value.characters.find((c) =>
        c.partners.some((partner) => partner._id === character._id),
      )?._id;
      if (!charId) return;
      const { error } = await store.updatePartner(
        active.value._id!,
        charId,
        character,
      );

      if (error.value) {
        console.error('Failed to update partner:', error.value);
        return;
      }
    }

    emit('close');
    // reset();
    // open.value = false;
  }
</script>

<style lang="scss" scoped>
  :deep(.v-overlay__content) {
    height: 100%;
  }

  :deep(.v-window__container) {
    height: 100%;
    width: 100%;
  }
</style>
