<template>
  <v-dialog class="w-fit" persistent v-model="open">
    <template #activator="{ props: dialogProps }">
      <slot :props="dialogProps">
        <v-btn
          color="indigo"
          :rounded="1"
          prepend-icon="mdi-code-brackets"
          v-bind="dialogProps"
          :block="$vuetify.display.mdAndDown"
        >
          Generate BBCode
        </v-btn>
      </slot>
    </template>

    <v-card class="max-w-[420px] place-self-center w-[420px] relative">
      <v-card-title class="text-h6 text-center flex flex-col text-wrap">
        <div class="absolute top-0 right-0 w-fit">
          <v-btn
            icon="mdi-close"
            variant="plain"
            color="white-darken-2"
            @click="open = false"
          />
        </div>
        Copy BBCode
        <slot name="note" />
        <v-divider class="my-2" />
      </v-card-title>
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
      <v-card-actions class="justify-center flex flex-col">
        <v-tooltip
          location="top"
          :open-on-hover="false"
          v-model="copiedTooltip"
        >
          <template #activator="{ props: tooltipProps }">
            <v-btn
              v-bind="tooltipProps"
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
  import { isCustomDigimonForm } from '~~/shared/type-guards';

  const props = defineProps<{
    character:
      | Character
      | Character[]
      | CustomDigimon
      | CustomDigimon[]
      | CustomDigimonSingleForm;
    level?: SelectableLevel;
    edit?: boolean;
  }>();

  const { copy } = useClipboard();

  const copiedTooltip = ref(false);
  const open = ref(false);

  const bbCode = computed(() => {
    if (Array.isArray(props.character))
      return props.character
        .map((char) => getBBCode(char))
        .join('\n\n[hr]\n\n');
    else
      return getBBCode(
        props.character,
        isCustomDigimonForm(props.character) && props.level
          ? { level: props.level }
          : undefined,
        !props.edit,
      );
  });

  const handleCopy = () => {
    copy(bbCode.value || '');
    copiedTooltip.value = true;
    setTimeout(() => (copiedTooltip.value = false), 2000);
  };
</script>
