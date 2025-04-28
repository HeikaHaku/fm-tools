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
    <v-col cols="12" class="text-center">
      <v-btn
        prepend-icon="mdi-plus"
        color="secondary"
        rounded="1"
        block
        @click="add"
      >
        {{ characters.length > 0 ? `Add A ${label}` : `Create ${label}` }}
      </v-btn>
    </v-col>

    <v-col cols="12" class="text-center">
      <v-select
        :items="characters"
        item-text="name.first"
        item-value="name.first"
        label="Select a Character"
        class="my-2"
        hide-details
        variant="outlined"
        v-model="selected"
      />
    </v-col>

    <v-col v-if="characters.length > 0" cols="12" class="text-center">
      <v-btn
        block
        prepend-icon="mdi-delete"
        rounded="1"
        color="red-lighten-1"
        @click="deleteChar"
      >
        Delete {{ label }}
      </v-btn>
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
    add: (c: (typeof characters.value)[number]) => void;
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
</script>
