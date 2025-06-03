<template>
  <form
    class="w-full flex flex-col justify-center align-center"
    @submit.prevent
  >
    <v-tooltip location="top">
      <template #activator="{ props: tooltipProps }">
        <span class="text-center w-fit" v-bind="tooltipProps">
          <v-switch label="Hidden" hide-details inset v-model="cls.hidden" />
        </span>
      </template>

      <span class="text-xs">
        Hidden {{ type.toLowerCase() }}es are not shown in the character
        creation screen to non-staff.
      </span>
    </v-tooltip>

    <v-text-field label="Name" required class="w-[300px]" v-model="cls.name" />
    <v-textarea
      label="Description"
      required
      class="w-[300px]"
      max-rows="5"
      no-resize
      v-model="cls.description"
    />

    <v-select
      v-if="type === 'Class'"
      :items="runtimeTypes.CharType"
      label="Class Type"
      class="w-[300px]"
      v-model="(cls as CharacterClass).type"
    />
  </form>
</template>

<script lang="ts" setup>
  defineProps<{
    type: 'Class' | 'Subclass';
  }>();

  const cls = defineModel<Partial<CharacterClass | CharacterSubclass>>('cls', {
    required: true,
  });
</script>
