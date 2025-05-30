<template>
  <v-dialog
    class="max-w-[1000px]"
    persistent
    v-model="open"
    @after-leave="refresh"
  >
    <template #activator="{ props: dialogProps }">
      <v-btn rounded="1" size="small" v-bind="dialogProps">Edit</v-btn>
    </template>

    <v-card>
      <v-card-title class="text-h5 font-weight-bold relative">
        <span>
          Edit Character &mdash;
          {{ editable.name.first }}
          {{ editable.name.last ? `${editable.name.last}` : '' }}
        </span>

        <span class="absolute right-0 top-0">
          <v-btn
            icon
            variant="text"
            rounded="1"
            class="absolute right-0 top-0"
            @click="open = false"
          >
            <v-icon icon="mdi-close" />
          </v-btn>
        </span>
      </v-card-title>

      <v-divider />
      <v-card-text>
        <FormCharacter
          :edit="true"
          :classes="classes || []"
          v-model:character="editable"
          @submit="submit"
        />
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
  const props = defineProps<{
    character: Character | Partner;
  }>();

  const editable = ref<Character | Partner>(
    JSON.parse(JSON.stringify(props.character)),
  );

  const store = useUserStore();
  const classStore = useClassStore();

  const { data: classes } = await classStore.fetchAll();

  const open = ref(false);

  async function submit() {
    await store.updateCharacter('me', editable.value);
    open.value = false;
  }

  async function refresh() {
    await store.fetchMe();
  }
</script>
