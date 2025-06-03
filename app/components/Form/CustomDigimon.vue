<template>
  <div>
    <h4 class="text-h4">{{ level }}</h4>
    <v-divider class="my-2 mb-4" />
    <form class="w-full place-self-center place-items-center">
      <v-row dense class="w-full justify-space-between">
        <v-col cols="12" md="6" class="text-center justify-center">
          <v-text-field label="Name" outlined v-model="entry.name" />
        </v-col>

        <v-col cols="12" md="6" class="text-center justify-center">
          <v-text-field
            :label="`Image URL${entry.image ? '' : '?'}`"
            outlined
            v-model="entry.image"
          />
        </v-col>
      </v-row>

      <v-row dense class="w-full justify-space-between">
        <v-col cols="12" md="6" class="text-center justify-center">
          <v-textarea
            rows="4"
            label="Description"
            outlined
            hint="What does this form look like, what does it do, is it a variant of another digimon, etc."
            persistent-hint
            v-model="entry.description"
          />
        </v-col>

        <v-col cols="12" md="6" class="text-center justify-center">
          <v-textarea
            rows="4"
            :label="`Other${entry.other ? '' : '?'}`"
            outlined
            hint="Anything else you'd like to add?"
            persistent-hint
            v-model="entry.other"
          />
        </v-col>
      </v-row>

      <v-row dense class="w-full justify-space-between">
        <v-col cols="12" md="6" class="text-center justify-center">
          <div class="w-full flex flex-col gap-2">
            <ModalUiAddAbility
              type="ability"
              v-model:abilities="entry.abilities"
            />
            <v-combobox
              multiple
              chips
              clearable
              readonly
              label="Abilities"
              hint="Click the button to add a new ability!"
              persistent-hint
              class="cursor-default! [&_*]:cursor-default!"
              v-model="entry.abilities"
            >
              <template #chip="{ item, index }">
                <ModalUiEditAbility
                  v-if="item"
                  type="ability"
                  v-model:entry="item.value"
                  @clear="entry.abilities.splice(index, 1)"
                />
              </template>
            </v-combobox>
          </div>
        </v-col>

        <v-col cols="12" md="6" class="text-center justify-center">
          <div class="w-full flex flex-col gap-2">
            <ModalUiAddAbility
              type="attack"
              v-model:abilities="entry.attacks"
            />
            <v-combobox
              multiple
              chips
              clearable
              readonly
              label="Attacks"
              hint="Click the button to add a new attack!"
              persistent-hint
              class="cursor-default! [&_*]:cursor-default!"
              v-model="entry.attacks"
            >
              <template #chip="{ item, index }">
                <ModalUiEditAbility
                  v-if="item"
                  type="attack"
                  v-model:entry="item.value"
                  @clear="entry.attacks.splice(index, 1)"
                />
              </template>
            </v-combobox>
          </div>
        </v-col>
      </v-row>

      <v-row dense class="w-full justify-center mt-6">
        <ModalBBCode
          v-slot="{ props: modalProps }"
          :character="entry"
          :level="level"
        >
          <v-btn
            rounded="1"
            color="green-lighten-2"
            prepend-icon="mdi-code-brackets"
            v-bind="modalProps"
          >
            Form BBCode
          </v-btn>
        </ModalBBCode>
      </v-row>
    </form>
  </div>
</template>

<script lang="ts" setup>
  const entry = defineModel<CustomDigimonSingleForm>('entry', {
    required: true,
  });

  defineProps<{
    level: SelectableLevel;
  }>();
</script>
