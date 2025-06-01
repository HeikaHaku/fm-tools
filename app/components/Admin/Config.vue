<template>
  <v-container fluid class="w-full h-full">
    <div class="grid grid-cols-[1fr_auto_6fr] w-full h-full">
      <v-list
        class="gap-2"
        :selected="[active?._id]"
        base-color="blue-lighten-2"
      >
        <!-- TODO: Add creating new configs -->
        <!-- <v-list-item
          class="rounded-md! my-2"
          prepend-icon="mdi-plus"
          :disabled="Boolean(newFormulas.find((f) => f.name === 'NewFormula'))"
          @click="addNewFormula"
        >
          <span class="ml-2">Add New Formula</span>
        </v-list-item> -->
        <v-list-item
          v-for="config in data"
          :key="config._id"
          :value="config._id"
          variant="tonal"
          class="rounded-md! my-2"
          @click="setActive(active?._id === config._id ? undefined : config)"
        >
          {{ config.display }}
        </v-list-item>
      </v-list>

      <v-divider vertical class="mx-4" />

      <div class="flex flex-col justify-center align-center w-full">
        <div
          class="w-full text-center flex flex-col justify-center items-center gap-4"
        >
          <template v-if="errorMessage">
            <v-alert
              type="error"
              class="w-full max-w-[600px]"
              closable
              variant="tonal"
              @click:close="errorMessage = undefined"
            >
              {{ errorMessage }}
            </v-alert>
          </template>

          <template v-else-if="message">
            <v-alert
              type="success"
              class="w-full max-w-[600px]"
              closable
              variant="tonal"
              @click:close="message = ''"
            >
              {{ message }}
            </v-alert>
          </template>

          <template v-if="active">
            <span class="text-2xl font-bold">{{ active.display }}</span>
            <div class="w-full justify-center text-center flex">
              <v-select
                v-if="options.length"
                :label="active!.display"
                :items="options"
                v-bind="active?.inputOptions"
                class="max-w-[400px]"
                hide-details
                v-model="active.value"
              />
              <v-text-field
                v-else-if="typeof active.value === 'string'"
                :label="active!.display"
                v-bind="active?.inputOptions"
                class="max-w-[400px]"
                hide-details
                v-model="active.value"
              />

              <v-number-input
                v-else-if="typeof active.value === 'number'"
                :label="active!.display"
                v-bind="active?.inputOptions"
                class="max-w-[400px]"
                hide-details
                v-model="active.value"
              />
            </div>
            <span class="text-sm font-italic">{{ active?.description }}</span>
            <div class="flex justify-evenly gap-4">
              <v-btn
                v-if="active"
                color="primary"
                prepend-icon="mdi-content-save"
                size="large"
                :loading="pending"
                :disabled="!active || pending"
                @click="save"
              >
                Save
              </v-btn>
            </div>
          </template>

          <template v-else-if="!message && !errorMessage">
            <v-alert type="info" class="w-full max-w-[600px]" variant="tonal">
              Select a config setting to get started
            </v-alert>
          </template>
        </div>
      </div>
    </div>
  </v-container>
</template>

<script lang="ts" setup>
  const store = useConfigStore();

  const { data, pending, error, refresh } = await store.fetchAll();

  const active = ref<ConfigSetting>();

  const errorMessage = ref<typeof error.value>();
  const message = ref<string>('');

  const options = computed(() => {
    if (!active.value) return [];
    return Array.isArray(active.value.options)
      ? active.value.options
      : (runtimeTypes[active.value.options as keyof typeof runtimeTypes] ?? []);
  });

  watch(error, (newError) => {
    if (newError) {
      errorMessage.value = newError.data.message;
    } else {
      errorMessage.value = undefined;
    }
  });

  function setActive(config?: ConfigSetting) {
    // Reset error and message when a new config is selected
    errorMessage.value = undefined;
    message.value = '';

    if (!config) {
      active.value = undefined;
      return;
    }

    active.value = config;
  }

  async function save() {
    if (!active.value) return;

    try {
      const { error: saveError } = await store.update(
        active.value._id!,
        active.value,
      );
      if (saveError.value) {
        errorMessage.value = saveError.value;
        return;
      }
      message.value = `Config setting "${active.value.display}" saved successfully.`;
    } catch (err) {
      console.error('Error saving config:', err);
    } finally {
      active.value = undefined; // Reset active after saving
      await refresh();
    }
  }
</script>
