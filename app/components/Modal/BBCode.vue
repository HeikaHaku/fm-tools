<template>
  <v-dialog class="w-fit">
    <template #activator="{ props }">
      <slot :props="props">
        <v-btn
          color="indigo"
          :rounded="1"
          prepend-icon="mdi-code-brackets"
          v-bind="props"
          :block="$vuetify.display.mdAndDown"
        >
          Generate BBCode
        </v-btn>
      </slot>
    </template>

    <v-card class="max-w-[420px] place-self-center w-[420px]">
      <v-card-title class="text-h6 text-center">Copy BBCode</v-card-title>
      <v-textarea
        label="BBCode"
        class="px-6 mb-4"
        rows="10"
        readonly
        no-resize
        hint="This is read-only and can't be edited. You may copy it to your clipboard manually or by clicking the button below."
        persistent-hint
        v-model="bbCode"
      />
      <v-card-actions class="justify-center">
        <v-tooltip
          location="top"
          :open-on-hover="false"
          v-model="copiedTooltip"
        >
          <template #activator="{ props }">
            <v-btn
              v-bind="props"
              color="primary"
              variant="flat"
              :rounded="1"
              prepend-icon="mdi-clipboard-outline"
              @click="handleCopy"
            >
              Copy to Clipboard
            </v-btn>
          </template>

          Copied
        </v-tooltip>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
  const _props = defineProps<{ character: Character | Character[] }>();

  const { copy } = useClipboard();

  const copiedTooltip = ref(false);

  const bbCode = computed(() => {
    if (Array.isArray(_props.character))
      return _props.character
        .map((char) => getBBCode(char))
        .join('\n\n[hr]\n\n');
    else return getBBCode(_props.character);
  });

  const handleCopy = () => {
    copy(bbCode.value || '');
    copiedTooltip.value = true;
    setTimeout(() => (copiedTooltip.value = false), 2000);
  };
</script>
