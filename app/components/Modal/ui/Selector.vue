<template>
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

  <v-row v-else dense>
    <template v-if="characters.length > 0">
      <v-col cols="12" class="text-center">
        <v-slide-group
          class="pa-2"
          mandatory="force"
          show-arrows
          v-model="selected"
        >
          <v-slide-group-item
            v-slot="{ isSelected, toggle }"
            v-for="(item, index) in characters"
            :key="index"
          >
            <v-btn
              class="mx-2"
              :color="isSelected ? 'primary' : 'default'"
              rounded
              @click="toggle"
            >
              {{ getName(item, index) }}
            </v-btn>
          </v-slide-group-item>
        </v-slide-group>
      </v-col>

      <v-col :cols="characters.length === 0 ? 12 : 6" class="text-start">
        <v-btn icon="mdi-plus" color="secondary" rounded="1" @click="add" />
      </v-col>

      <v-col cols="6" class="text-end">
        <v-btn
          icon="mdi-delete"
          rounded="1"
          color="red-lighten-1"
          @click="deleteChar"
        />
      </v-col>
    </template>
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
