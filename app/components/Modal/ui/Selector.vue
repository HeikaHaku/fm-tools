<template>
  <!-- Desktop -->
  <div v-if="$vuetify.display.mdAndUp">
    <v-btn class="my-4" color="secondary" rounded="2" block @click="add">
      {{ characters.length > 0 ? `Add A ${label}` : `Create ${label}` }}
    </v-btn>

    <v-virtual-scroll
      :items="characters"
      height="600"
      :item-height="50"
      :item-key="(item) => item.name.first + item.name.last"
    >
      <template #default="{ item, index }">
        <v-list-item
          class="rounded-lg mr-2 my-1"
          :active="selected === index"
          @click="selected = index"
        >
          <v-list-item-title>
            {{ getName(item, index) }}
          </v-list-item-title>
        </v-list-item>
      </template>
    </v-virtual-scroll>

    <v-btn
      class="mt-4"
      color="red-lighten-1"
      rounded="2"
      block
      prepend-icon="mdi-delete"
      @click="deleteChar"
    >
      Delete {{ label }}
    </v-btn>
  </div>

  <!-- Mobile -->
  <v-row v-else dense>
    <v-row dense class="mb-1">
      <v-col :cols="characters.length > 0 ? 6 : 12" class="text-center">
        <v-tooltip
          :open-on-hover="false"
          location="top"
          v-model="characterAdded"
        >
          <template #activator="{ props }">
            <v-btn
              v-bind="props"
              prepend-icon="mdi-plus"
              color="secondary"
              rounded="1"
              size="small"
              block
              @click="(add(), handleMobileAdd())"
            >
              {{ characters.length > 0 ? `Add A ${label}` : `Create ${label}` }}
            </v-btn>
          </template>
          Character Added
        </v-tooltip>
      </v-col>

      <v-col v-if="characters.length > 0" cols="6" class="text-center">
        <v-btn
          block
          prepend-icon="mdi-delete"
          rounded="1"
          size="small"
          color="red-lighten-1"
          @click="deleteChar"
        >
          Delete {{ label }}
        </v-btn>
      </v-col>
    </v-row>

    <v-col cols="12" class="text-center">
      <v-select
        :items="characters"
        label="Select a Character"
        class="my-2"
        hide-details
        variant="outlined"
        :disabled="characters.length === 0"
        :model-value="characters[selected]"
        @update:model-value="
          (e) => (selected = e ? (characters.indexOf(e as Character) ?? 0) : 0)
        "
      >
        <template #item="{ item, index, props }">
          <v-list-item
            v-bind="props"
            :title="getName(item.value, index)"
            :active="selected === index"
          />
        </template>

        <template #selection>
          <v-list-item :title="getName(characters[selected]!, selected)" />
        </template>
      </v-select>
    </v-col>
  </v-row>
</template>

<script lang="ts" setup>
  const selected = defineModel<number>('selected', {
    required: true,
    default: 0,
  });
  const characters = defineModel<Character[] | Partner[]>('characters', {
    default: [],
  });

  defineProps<{
    add: () => void;
    getName: (c: (typeof characters.value)[number], index: number) => string;
    label: string;
  }>();

  function deleteChar() {
    characters.value.splice(selected.value, 1);
    selected.value = Math.max(
      0,
      selected.value < characters.value.length - 1
        ? selected.value
        : characters.value.length - 1,
    );
  }

  const characterAdded = ref(false);

  const handleMobileAdd = () => {
    characterAdded.value = true;
    setTimeout(() => (characterAdded.value = false), 2000);
  };
</script>
