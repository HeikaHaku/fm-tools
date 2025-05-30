<template>
  <v-dialog class="w-fit">
    <template #activator="{ props }">
      <v-btn
        color="teal"
        :rounded="1"
        prepend-icon="mdi-tournament"
        v-bind="props"
        :block="$vuetify.display.mdAndDown"
      >
        {{
          isHuman(character) && !character.line
            ? 'Add Evolution Line'
            : 'Manage Evolution Line'
        }}
      </v-btn>
    </template>

    <v-card class="place-self-center w-[600px] sm:w-[1000px] h-fit">
      <v-card-title class="text-h6 text-center">
        Manage Evolution Line
      </v-card-title>
      <v-row v-if="isDigimon(character)" dense class="justify-center">
        <v-col cols="5" class="text-center">
          <v-card
            variant="tonal"
            class="h-[64px] flex flex-row place-content-center text-h6"
          >
            <v-icon>mdi-egg-easter</v-icon> Egg
          </v-card>
        </v-col>
      </v-row>

      <v-row dense class="justify-center">
        <template
          v-for="(form, index) in runtimeTypes.ArmorLevel.filter(
            (l) => l !== 'Egg',
          )"
          :key="index"
        >
          <v-col cols="10" sm="5" class="text-center">
            <v-card variant="tonal" class="min-h-[100px]">
              <v-card-title class="text-h6 text-center">
                {{ form }}
              </v-card-title>

              <v-row v-if="character.line?.[form]?.length" dense>
                <v-col
                  v-for="(name, nIndex) in character.line[form]"
                  :key="nIndex"
                  cols="12"
                  class="text-center justify-center"
                >
                  <v-text-field
                    label="Name"
                    hide-details
                    required
                    class="w-[80%] place-self-center"
                    density="compact"
                    v-model="character.line[form][nIndex]"
                  >
                    <template #append>
                      <v-btn
                        icon
                        color="red-lighten-1"
                        variant="plain"
                        @click="character.line[form].splice(nIndex, 1)"
                      >
                        <v-icon>mdi-delete</v-icon>
                      </v-btn>
                    </template>
                  </v-text-field>
                </v-col>
              </v-row>

              <v-btn
                color="primary"
                variant="tonal"
                rounded="1"
                prepend-icon="mdi-pokeball"
                class="my-2"
                @click="addForm(form)"
              >
                Add {{ form }} Form
              </v-btn>
            </v-card>
          </v-col>
        </template>
      </v-row>

      <v-card-actions class="justify-center">
        <span class="text-caption text-center">
          <v-icon>mdi-information-outline</v-icon> Forms are saved
          automatically. You can close this dialog anytime.
        </span>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
  import { isHuman, isDigimon } from '~~/shared/type-guards';

  const character = defineModel<Character | Partner>('character', {
    required: true,
  });

  function addForm(form: keyof Line) {
    if (!character.value.line) {
      character.value.line = {} as Line;
    }

    if (!character.value.line[form]) {
      character.value.line[form] = [];
    }

    character.value.line[form].push('');
  }
</script>
