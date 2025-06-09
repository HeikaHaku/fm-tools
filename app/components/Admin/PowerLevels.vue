<template>
  <v-container fluid class="w-full h-full">
    <div class="grid grid-cols-[1fr_auto_6fr] w-full h-full">
      <v-list
        class="gap-2"
        :selected="[active?._id]"
        base-color="blue-lighten-2"
      >
        <div class="flex justify-center">
          <v-switch
            label="Localized"
            inset
            color="primary"
            hide-details
            v-model="localized"
          />
        </div>
        <!-- TODO: Add creating new Power Levels -->
        <!-- <v-list-item
          class="rounded-md! my-2"
          prepend-icon="mdi-plus"
          :disabled="Boolean(newFormulas.find((f) => f.name === 'NewFormula'))"
          @click="addNewFormula"
        >
          <span class="ml-2">Add New Formula</span>
        </v-list-item> -->
        <v-list-item
          v-for="pl in items"
          :key="pl._id"
          :value="pl._id"
          variant="tonal"
          class="rounded-md! my-2"
          @click="setActive(active?._id === pl._id ? undefined : pl)"
        >
          {{ getName(pl) }}
        </v-list-item>
      </v-list>

      <v-divider vertical class="mx-4" />

      <div class="flex flex-col justify-center align-center w-full h-full">
        <div
          class="w-full h-full text-center flex flex-col justify-center items-center gap-4"
        >
          <template v-if="errorMessage">
            <div class="w-full max-w-[600px]">
              <v-alert
                type="error"
                closable
                variant="tonal"
                @click:close="errorMessage = undefined"
              >
                {{ errorMessage }}
              </v-alert>
            </div>
          </template>

          <template v-else-if="message">
            <div class="w-full max-w-[600px]">
              <v-alert
                type="success"
                closable
                variant="tonal"
                @click:close="message = ''"
              >
                {{ message }}
              </v-alert>
            </div>
          </template>

          <template v-if="active">
            <v-card variant="tonal" class="w-full max-w-[600px]">
              <v-card-title class="text-2xl font-bold">
                {{ getName(active) }} Power Level
              </v-card-title>
              <v-card-text class="flex! flex-col! justify-center align-center">
                <v-number-input
                  label="Power Level Value"
                  :min="0"
                  required
                  class="max-w-[400px] w-full"
                  control-variant="hidden"
                  persistent-hint
                  hint="The EP cost and relative strength of this power level."
                  v-model="active.value"
                />
              </v-card-text>
              <v-card-actions class="flex justify-evenly gap-4">
                <v-btn
                  v-if="active"
                  color="primary"
                  prepend-icon="mdi-content-save"
                  size="large"
                  :loading="pending"
                  :disabled="!active || pending || !dirty"
                  variant="elevated"
                  @click="save"
                >
                  Save
                </v-btn>
              </v-card-actions>
            </v-card>
          </template>

          <template v-else-if="!message && !errorMessage">
            <div class="w-full max-w-[600px]">
              <v-alert type="info" variant="tonal">
                Select a power level to get started
              </v-alert>
            </div>
          </template>
        </div>
      </div>
    </div>
  </v-container>
</template>

<script lang="ts" setup>
  const store = useEPCalcStore();

  const { data, pending, error, refresh } = await store.fetchAllPowerLevels();

  const active = ref<PowerLevel>();
  const localized = ref(false);

  const errorMessage = ref<typeof error.value>();
  const message = ref<string>('');

  watch(error, (newError) => {
    if (newError) {
      errorMessage.value = newError.data.message;
    } else {
      errorMessage.value = undefined;
    }
  });

  const items = computed(() =>
    JSON.parse(
      JSON.stringify((data.value || []).toSorted((a, b) => a.value - b.value)),
    ),
  );

  const dirty = computed(() => {
    if (!active.value) return false;
    return data.value?.some(
      (pl) => pl._id === active.value?._id && pl.value !== active.value?.value,
    );
  });

  function getName(pl: PowerLevel) {
    return localized.value ? pl.localized : pl.name;
  }

  function setActive(pl?: PowerLevel) {
    // Reset error and message when a new power level is selected
    errorMessage.value = undefined;
    message.value = '';

    if (!pl) {
      active.value = undefined;
      return;
    }

    active.value = pl;
  }

  async function save() {
    if (!active.value) return;

    try {
      const { error: saveError } = await store.updatePowerLevel(
        active.value,
        localized.value,
      );
      if (saveError.value) {
        errorMessage.value = saveError.value;
        return;
      }
      message.value = `Power Level "${getName(active.value)}" updated.`;
    } catch (err) {
      console.error('Error saving power level:', err);
    } finally {
      active.value = undefined; // Reset active after saving
      await refresh();
    }
  }
</script>
