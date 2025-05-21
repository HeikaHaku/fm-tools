<template>
  <v-card
    class="w-full h-full flex! flex-col px-2 rounded-lg shadow-lg"
    elevation="8"
    variant="tonal"
  >
    <!-- Header -->
    <v-divider class="mx-4 opacity-50!">
      <span class="text-primary font-semibold text-sm flex items-center gap-1">
        <v-icon>mdi-account</v-icon> Character Info
      </span>
    </v-divider>

    <!-- Character Selector -->
    <div>
      <v-select
        :items="user?.characters || []"
        item-title="name.first"
        label="Select Character"
        density="compact"
        hide-details
        class="mb-3 mt-1"
        return-object
        item-value="_id"
        v-model="selectedCharacter"
      />
    </div>

    <div
      v-if="selectedCharacter"
      class="flex gap-4 items-center mt-1 flex-grow"
    >
      <!-- Avatar (conditionally rendered) -->
      <div
        v-if="avatar"
        class="w-24 h-24 overflow-hidden rounded-md border border-gray-600 shrink-0 place-self-start mt-1"
      >
        <v-img :src="avatar" cover class="w-full h-full" />
      </div>

      <!-- Character Info -->
      <div class="flex flex-col justify-between text-sm flex-1 h-full py-1">
        <div>
          <div class="font-bold text-lg leading-tight">
            {{ selectedCharacter?.name.first }}
            <template v-if="selectedCharacter?.name.last">
              {{ ` ${selectedCharacter?.name.last}` }}
            </template>
          </div>

          <v-divider class="my-2" />

          <!-- Currency List (from user) -->
          <div class="text-sm space-y-0.5">
            <div
              v-for="(amount, currency) in user?.currencies"
              :key="currency"
              class="flex justify-between"
            >
              <span class="capitalize">
                {{ currency }}
              </span>
              <span class="font-medium">
                {{ amount }}
              </span>
            </div>
          </div>

          <v-divider class="my-2" />

          <!-- EP -->
          <div class="text-sm">
            <div class="flex justify-between">
              <span>EP</span>
              <span class="font-medium">
                {{ selectedCharacter?.ep }}
              </span>
            </div>
          </div>
        </div>

        <!-- Partner List -->
        <div
          v-if="selectedCharacter?.partners.length"
          class="mt-2 text-sm opacity-50"
        >
          <span class="font-medium line-clamp-1">
            Partners:
            {{
              selectedCharacter.partners
                .map(
                  (partner) =>
                    partner.name.first +
                    (partner.name.last ? partner.name.last : ''),
                )
                .join(', ')
            }}
          </span>
        </div>
      </div>
    </div>
  </v-card>
</template>

<script lang="ts" setup>
  const image = z.url();

  const userStore = useUserStore();
  const { data: user } = await userStore.fetchMe();

  const selectedCharacter = defineModel<Character | null>('selectedCharacter');

  const avatar = computed(() => {
    if (
      selectedCharacter.value?.appearance &&
      image.safeParse(selectedCharacter.value.appearance).success
    ) {
      return selectedCharacter.value.appearance;
    }
    return 'https://cdn.discordapp.com/avatars/113040263206715392/b5fe4a50a36606d9947939627ecdc52a.webp';
    // return null;
  });
</script>
