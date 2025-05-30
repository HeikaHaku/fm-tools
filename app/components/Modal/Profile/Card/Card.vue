<template>
  <v-dialog v-model="show">
    <template #activator="{ props: dialogProps }">
      <v-btn rounded="1" size="small" v-bind="dialogProps">Look Closer</v-btn>
    </template>
    <v-card class="h-full place-self-center">
      <v-card-title class="text-lg font-semibold text-center relative">
        <span class="text-wrap">
          Dossier on {{ props.character.name.first
          }}{{
            props.character.name.last ? ` ${props.character.name.last}` : ''
          }}
        </span>

        <span class="absolute right-0 top-0">
          <v-btn
            icon
            variant="text"
            rounded="1"
            class="absolute right-0 top-0"
            @click="show = false"
          >
            <v-icon icon="mdi-close" />
          </v-btn>
        </span>
      </v-card-title>

      <v-divider class="mb-2" />

      <v-card-text class="h-full">
        <div class="flex gap-4 h-150">
          <ModalProfileCardId
            :character="props.character"
            :card-color="cardColor"
          />

          <div
            class="grid auto-rows-fr h-full w-120 outline-1 shadow-md shadow-gray-500 rounded-md justify-evenly"
          >
            <div class="text-center flex flex-col">
              <h2 class="font-semibold">Personality</h2>
              <v-divider class="my-1 opacity-50!" />
              <div class="text-wrap overflow-y-auto h-full px-4 pb-2 flex-grow">
                {{
                  character.personality ||
                  "Report on personality not found in subject's file. Please request a copy from the organization."
                }}
              </div>
              <v-divider class="my-1 opacity-50!" />
            </div>

            <div class="text-center flex flex-col">
              <h2 class="font-semibold">History</h2>
              <v-divider class="my-1 opacity-50!" />
              <div class="text-wrap overflow-y-auto h-full flex-grow px-4 pb-2">
                {{
                  character.history ||
                  "Background report on subject's history not found in subject's file. Please request a copy from the organization."
                }}
              </div>

              <v-divider
                v-if="!isAvatar(character.appearance)"
                class="my-1 opacity-50!"
              />
            </div>

            <div
              v-if="!isAvatar(character.appearance)"
              class="text-center flex flex-col"
            >
              <h2 class="font-semibold">Appearance</h2>
              <v-divider class="my-1 opacity-50!" />
              <div class="text-wrap overflow-y-auto h-full flex-grow px-4 pb-2">
                {{
                  character.appearance ||
                  "Details about subject's appearance not found in subject's file. Please request a copy from the organization."
                }}
              </div>
            </div>
          </div>
        </div>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
  import { isAvatar } from '~~/shared/type-guards';

  const props = defineProps<{
    character: Human | Digimon;
  }>();

  const show = ref(false);

  const { cardColor } = useCardColors(toRef(props, 'character'));
</script>
