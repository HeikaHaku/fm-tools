<template>
  <v-dialog
    class="max-w-[1200px]"
    v-model="open"
    @after-leave="((characters = []), addCharacter())"
  >
    <template #activator="{ props }">
      <v-btn
        v-bind="props"
        color="primary"
        prepend-icon="mdi-account-plus"
        rounded="1"
        variant="plain"
      >
        Create Character
      </v-btn>
    </template>

    <v-card class="pa-6 rounded">
      <v-card-title class="text-center mb-4">
        <span class="text-h5">Create New Character</span>
        <br />
        <span class="text-caption text-wrap">
          Note that this form is for your main character(s). You can add
          partners through the Manage Partners button.
        </span>
      </v-card-title>

      <v-divider />

      <v-responsive>
        <v-row v-if="$vuetify.display.mdAndUp">
          <!-- Sidebar Character List -->
          <v-col cols="12" md="3" class="pa-4 relative">
            <ModalUiSelector
              :add="addCharacter"
              :get-name="getName"
              label="Character"
              v-model:selected="selected"
              v-model:characters="characters"
            />
          </v-col>

          <!-- Main Form Area -->
          <v-col
            cols="12"
            md="9"
            class="pa-4 flex place-items-center justify-center"
          >
            <!-- <span v-if="characters.length >= 1">
              Character Form goes here for Character {{ selected + 1 }}.
            </span> -->
            <FormCharacter
              v-if="characters.length"
              :key="selected"
              class="size-full"
              :classes="classes || []"
              v-model:character="characters[selected]!"
              @remove="characters.splice(selected, 1)"
            />

            <span v-else class="text-center text-h6 font-weight-medium">
              Click Create Character to get started!
            </span>
            <!-- CharacterForm -->
          </v-col>
        </v-row>

        <v-container v-else>
          <ModalUiSelector
            :add="addCharacter"
            :get-name="getName"
            label="Character"
            v-model:selected="selected"
            v-model:characters="characters"
          />

          <v-divider class="my-4" />

          <FormCharacter
            v-if="characters.length"
            :key="selected"
            class="size-full"
            :classes="classes || []"
            v-model:character="characters[selected]!"
            @remove="characters.splice(selected, 1)"
          />

          <span v-else class="text-center text-h6 font-weight-medium">
            Click Create Character to get started!
          </span>
        </v-container>
      </v-responsive>

      <v-divider class="my-6" />

      <v-card-actions class="flex justify-space-between">
        <v-row dense>
          <v-col cols="12" sm="6" class="text-center sm:text-start!">
            <v-btn
              v-if="loggedIn"
              :disabled="characters.length === 0"
              color="success"
              :rounded="1"
              @click="saveCharacters"
            >
              {{ characters.length > 1 ? 'Save Characters' : 'Save Character' }}
            </v-btn>

            <v-dialog v-else class="max-w-[420px]">
              <template #activator="{ props }">
                <v-btn
                  v-bind="props"
                  class="text-center sm:text-start!"
                  color="primary"
                  rounded="1"
                >
                  <template #prepend>
                    <v-icon icon="mdi-login" />
                  </template>
                  Login to Save Characters
                </v-btn>
              </template>

              <Login />
            </v-dialog>
          </v-col>

          <v-col cols="12" sm="6" class="text-center sm:text-end!">
            <ModalBBCode
              v-slot="{ props }"
              v-if="characters.length > 1"
              :character="characters"
            >
              <v-btn
                color="primary"
                variant="text"
                prepend-icon="mdi-code-tags"
                :rounded="1"
                v-bind="props"
              >
                Generate BBCode For All
              </v-btn>
            </ModalBBCode>
          </v-col>
        </v-row>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
  const { loggedIn } = useUserSession();
  const classStore = useClassStore();
  const userStore = useUserStore();

  const { data: classes } = await classStore.fetchAll();

  const characters = ref([] as Character[]);
  const selected = ref(0);

  const open = ref(false);

  watch(open, async (val) => {
    if (val) await classStore.fetchAll();
  });

  addCharacter();

  function addCharacter() {
    characters.value.push({
      name: { first: '' },
      partners: [] as Partner[],
      // Add other character properties here
    } as Character);
  }

  async function saveCharacters() {
    // TODO: When less tired, check if sending all at once will work.
    if (characters.value.length === 0) return;
    for (const character of characters.value)
      await userStore.addCharacter('me', character);
    open.value = false;
  }

  const getName = (character: Character | Partner, index: number) =>
    `${character.name.first}${character.name.last ? ` ${character.name.last}` : ''}` ||
    `Character ${index + 1}`;
</script>
