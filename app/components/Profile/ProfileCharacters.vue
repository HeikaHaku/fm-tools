<template>
  <div v-if="characters.length" class="flex flex-col gap-4">
    <div class="flex justify-center h-fit">
      <v-switch
        label="Show Partners"
        inset
        color="primary"
        hide-details
        v-model="showPartners"
      />
      <!-- More Settings here as needed -->
    </div>
    <v-slide-group show-arrows center-active :touch="true" v-model="active">
      <v-slide-group-item
        v-slot="{ isSelected, toggle }"
        v-for="character in characters"
        :key="character._id"
      >
        <div class="py-4 mx-4 flex flex-col gap-4">
          <ProfileCharacterCard
            :character="character"
            :is-me="isMe"
            :selected="isSelected"
          />
          <div class="flex justify-around">
            <v-btn
              v-if="isMainCharacter(character)"
              rounded="1"
              size="small"
              @click="toggle"
            >
              {{ isSelected ? 'Put Away' : 'Open Bag' }}
            </v-btn>
            <ModalCharacterEdit v-if="isMe" :character="character" />
            <ModalProfileCard :character="character" />
          </div>
        </div>
      </v-slide-group-item>
    </v-slide-group>

    <v-divider />

    <v-window
      :show-arrows="false"
      class="flex-grow inventory"
      :touch="true"
      v-model="active"
    >
      <v-window-item
        v-for="character in characters"
        :key="character._id"
        class="h-full"
      >
        <ProfileCharacterInventory
          v-if="isMainCharacter(character)"
          :character="character"
          :is-me="isMe"
          :active="active"
        />
        <div v-else>
          Hello! We've been trying to reach you about your car's extended
          warranty.
        </div>
      </v-window-item>
    </v-window>
  </div>

  <v-alert v-else class="h-fit!" type="info" variant="tonal" elevation="2">
    This user has yet to create any characters.
  </v-alert>
</template>

<script lang="ts" setup>
  import { isMainCharacter } from '~~/shared/type-guards';

  const props = defineProps<{ user: User; isMe: boolean }>();

  watch(props.user, (newUser) => console.log('User updated:', newUser), {
    immediate: true,
  });

  const characters = computed(() => {
    return props.user.characters.flatMap((character) => {
      if (!showPartners.value) return character;
      return [character, ...(character.partners || [])];
    });
  });

  const active = ref<number | undefined>();
  const showPartners = ref(true);

  const router = useRouter();
  const route = useRoute();

  const foundIndex = route.query.character
    ? characters.value.findIndex(
        (c) =>
          isMainCharacter(c) &&
          ((c.name.first + ' ' + (c.name.last || '')).trim() ===
            route.query.character ||
            c._id === route.query.character),
      )
    : -1;

  active.value = foundIndex === -1 ? undefined : foundIndex;

  watch(active, (val) => {
    if (val === undefined) {
      router.replace({ query: { ...route.query, character: undefined } });
      return;
    }

    const selectedCharacter = characters.value[val]!;

    if (isMainCharacter(selectedCharacter)) {
      // Check for any character with the same first and last name but a different _id
      const shared = props.user.characters.find(
        (c) =>
          c.name.first === selectedCharacter.name.first &&
          c.name.last === selectedCharacter.name.last &&
          c._id !== selectedCharacter._id,
      );

      // If a shared character is found, use the current character's _id; otherwise, use the name
      const id = shared
        ? selectedCharacter._id
        : (
            selectedCharacter.name.first +
            ' ' +
            (selectedCharacter.name.last || '')
          ).trim();

      // Update the query with the correct id or name
      router.replace({
        query: { ...route.query, character: id },
      });
    }
  });
</script>

<style lang="scss" scoped>
  :deep(.v-window.inventory) {
    .v-window__container {
      height: 100%;
    }
  }
</style>
