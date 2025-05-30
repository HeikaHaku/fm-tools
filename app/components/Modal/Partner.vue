<template>
  <v-dialog class="max-w-[1200px] w-fit">
    <template #activator="{ props }">
      <v-btn
        v-bind="props"
        color="green-darken-3"
        :rounded="1"
        prepend-icon="mdi-account-multiple"
        :block="$vuetify.display.mdAndDown"
      >
        Manage Partners
      </v-btn>
    </template>

    <v-card class="place-self-center w-[1100px] pa-6">
      <v-card-title class="text-h5 text-center mb-4">
        Manage Partners
      </v-card-title>

      <v-divider />

      <v-responsive>
        <v-row v-if="$vuetify.display.mdAndUp">
          <!-- Sidebar Character List -->
          <v-col cols="12" md="3" class="pa-4 relative">
            <ModalUiSelector
              :add="addPartner"
              :get-name="getName"
              label="Partner"
              v-model:selected="selected"
              v-model:characters="character.partners"
            />
          </v-col>

          <!-- Main Form Area -->
          <v-col
            cols="12"
            md="9"
            class="pa-4 flex place-items-center justify-center"
          >
            <FormCharacter
              v-if="character.partners.length"
              :key="selected"
              class="size-full"
              :classes="classes || []"
              v-model:character="character.partners[selected]!"
              @remove="character.partners.splice(selected, 1)"
            />

            <span v-else class="text-center text-h6 font-weight-medium">
              Click Create Partner to get started!
            </span>
            <!-- CharacterForm -->
          </v-col>
        </v-row>

        <v-container v-else>
          <ModalUiSelector
            :add="addPartner"
            :get-name="getName"
            label="Partner"
            v-model:selected="selected"
            v-model:characters="character.partners"
          />

          <v-divider class="my-4" />

          <FormCharacter
            v-if="character.partners.length"
            :key="selected"
            class="size-full"
            :classes="classes || []"
            v-model:character="character.partners[selected]!"
            @remove="character.partners.splice(selected, 1)"
          />

          <span v-else class="text-center text-h6 font-weight-medium">
            Click Create Partner to get started!
          </span>
        </v-container>
      </v-responsive>
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
  const character = defineModel<Character>('character', { required: true });
  const selected = ref(0);

  defineProps<{
    classes: CharacterClass[];
  }>();

  function addPartner() {
    character.value.partners.push({ name: { first: '' } } as Partner);
  }

  const getName = (character: Character | Partner, index: number) =>
    `${character.name.first}${character.name.last ? ` ${character.name.last}` : ''}` ||
    `Partner ${index + 1}`;
</script>
