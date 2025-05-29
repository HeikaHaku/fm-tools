<template>
  <div class="flex h-full w-full gap-4 justify-center">
    <div class="flex flex-col gap-4">
      <v-card elevation="2" class="pa-4 pt-0" variant="tonal">
        <v-card-title class="text-xl font-semibold" tag="h2">
          User Info
        </v-card-title>
        <v-divider class="mb-2 opacity-33!" />
        <div class="flex justify-between gap-4">
          <div class="space-y-2">
            <div>
              <strong>Username: </strong>
              <span>{{ user.name }}</span>
            </div>
            <div>
              <strong>Role: </strong>
              <RoleEmblem :role="user.role" />
            </div>
            <template v-if="isMe">
              <div>
                <strong>Email: </strong>
                <span>{{ user.email }}</span>
              </div>
              <v-btn size="small" class="mt-2" variant="outlined" rounded="1">
                Change Email
              </v-btn>
            </template>
          </div>

          <!-- Avatar -->
          <div class="flex flex-col gap-4 justify-end items-center">
            <div
              class="w-[100px] h-[100px] border-2 border-gray-600 rounded-xs shadow-lg shadow-gray-500/50"
            >
              <v-img
                v-if="user.avatar"
                :src="user.avatar"
                class="rounded-xs"
                :width="100"
              />

              <div v-else class="bg-gray-200 flex items-center justify-center">
                <span class="text-gray-500">No Avatar</span>
              </div>
            </div>

            <v-dialog
              v-if="isMe"
              v-model="changeAvatarDialog"
              @after-leave="avatar = ''"
            >
              <template #activator="{ props: dialogProps }">
                <v-btn
                  variant="outlined"
                  v-bind="dialogProps"
                  size="small"
                  @click="changeAvatar"
                >
                  Change Avatar
                </v-btn>
              </template>

              <v-card class="h-25 w-[400px] place-self-center pa-4">
                <v-card-title class="text-lg font-semibold">
                  Change Avatar
                </v-card-title>
                <v-card-text>
                  <v-text-field
                    label="New Avatar (URL)"
                    class="min-w-75"
                    density="compact"
                    :error-messages="
                      (avatar &&
                        avatarSchema
                          .safeParse(avatar)
                          .error?.issues.map((issue) => issue.message)) ||
                      []
                    "
                    v-model="avatar"
                  />
                </v-card-text>

                <v-card-actions class="flex justify-between! w-full">
                  <v-btn color="error" @click="changeAvatarDialog = false">
                    Cancel
                  </v-btn>
                  <v-btn color="secondary" @click="changeAvatar">Submit</v-btn>
                </v-card-actions>
              </v-card>
            </v-dialog>
          </div>
        </div>
      </v-card>

      <v-card elevation="2" class="pa-4 pt-0" variant="tonal">
        <v-card-title class="text-xl font-semibold" tag="h2">
          Currencies
        </v-card-title>
        <v-divider class="mb-2 opacity-33!" />
        <div class="space-y-1">
          <div
            v-for="(value, key) in user.currencies"
            :key="key"
            class="flex justify-between gap-4"
          >
            <strong class="capitalize">{{ key }}:</strong>
            <span>{{ format(value) }}</span>
          </div>
        </div>
      </v-card>
    </div>

    <div class="flex flex-col gap-4">
      <v-card elevation="2" class="pa-4 pt-0" variant="tonal">
        <v-card-title class="text-xl font-semibold" tag="h2">
          Stats
        </v-card-title>
        <v-divider class="mb-2 opacity-33!" />

        <div class="space-y-1 grid grid-cols-[auto_auto] gap-x-4">
          <template v-for="stat in stats" :key="stat.label">
            <strong class="justify-self-end">{{ stat.label }}:</strong>
            <span class="justify-self-start">{{ stat.value }}</span>
          </template>
        </div>
      </v-card>

      <template v-if="isMe">
        <v-card elevation="2" class="pa-4" variant="tonal">
          <v-card-title class="text-xl font-semibold" tag="h2">
            Account Settings
          </v-card-title>
          <v-divider class="mb-2 opacity-33!" />
          <div class="space-y-1 flex flex-col">
            <v-btn color="error" variant="tonal" rounded="1">
              Delete Account
            </v-btn>
            <span class="text-xs text-center text-red-400">
              (Warning, this cannot be undone.)
            </span>
          </div>
        </v-card>
      </template>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { avatar as avatarSchema } from '~~/shared/zod-helpers';

  const props = defineProps<{ user: User; isMe: boolean }>();

  const userStore = useUserStore();

  const format = new Intl.NumberFormat().format;

  const totalEP = computed(() =>
    props.user.characters.reduce((sum, char) => sum + char.ep || 0, 0),
  );

  const highestEP = computed(() =>
    props.user.characters.reduce(
      (max, char) => {
        const val = Math.max(max.value, char.ep || 0);
        if (val > max.value)
          return {
            name: `${char.name.first}${char.name.last ? ` ${char.name.last}` : ''}`,
            value: val,
          };
        return max;
      },
      { name: '', value: -1 },
    ),
  );

  const totalCharacters = computed(
    () =>
      props.user.characters.flatMap((char) => [char, ...(char.partners || [])])
        .length,
  );

  const favoriteItem = computed(() =>
    props.user.characters.reduce(
      (acc, char) => {
        const quant = char.inventory.reduce(
          (itemAcc, item) => {
            const quantity = item.price.adjusted.reduce(
              (sum, cur) => sum + cur.quantity,
              0,
            );
            if (quantity > itemAcc.quantity)
              return { name: item.name, quantity };

            return itemAcc;
          },
          { name: '', quantity: 0 },
        );
        if (quant.quantity > acc.quantity)
          return { name: quant.name, quantity: quant.quantity };
        return acc;
      },
      { name: '', quantity: 0 },
    ),
  );

  const mostPartners = computed(() =>
    props.user.characters.reduce(
      (max, char) => {
        const partnerCount = (char.partners || []).length;
        if (partnerCount > max.count) {
          return {
            name: `${char.name.first}${char.name.last ? ` ${char.name.last}` : ''}`,
            count: partnerCount,
          };
        }
        return max;
      },
      { name: '', count: -1 },
    ),
  );

  const numItems = computed(
    () => props.user.characters.flatMap((char) => char.inventory).length,
  );

  const totalItems = computed(() =>
    props.user.characters.reduce(
      (sum, char) =>
        sum +
        char.inventory.reduce(
          (itemSum, item) =>
            itemSum +
            item.price.adjusted.reduce((acc, cur) => acc + cur.quantity, 0),
          0,
        ),
      0,
    ),
  );

  const favoriteClass = computed(() => {
    const counts = props.user.characters
      .flatMap((c) => c.classes)
      .filter(Boolean)
      .map((cls) => cls!.subclass || cls!.class)
      .reduce(
        (acc, name) => {
          acc[name] = (acc[name] || 0) + 1;
          return acc;
        },
        {} as Record<string, number>,
      );

    const [name, count] = Object.entries(counts).reduce(
      (max, entry) => (entry[1] > max[1] ? entry : max),
      ['', 0],
    );

    return {
      name,
      count,
    };
  });

  const veterans = computed(
    () => props.user.characters.filter((char) => char.veteran.value).length,
  );

  const stats = computed(() => [
    ...(props.user.characters.length > 1
      ? [
          { label: 'Total EP', value: format(totalEP.value) },
          {
            label: 'Highest EP',
            value: `${highestEP.value.name} (${format(highestEP.value.value)})`,
          },
          {
            label: 'Characters (Groups)',
            value: props.user.characters.length,
          },
          { label: 'Characters (Total)', value: totalCharacters.value },
          {
            label: 'Most Partners',
            value: `${mostPartners.value.name} (${mostPartners.value.count})`,
          },
          {
            label: 'Unique Items',
            value: format(numItems.value),
          },
          {
            label: 'Total Items',
            value: format(totalItems.value),
          },
          ...(favoriteItem.value.quantity > 1
            ? [
                {
                  label: 'Favorite Item',
                  value: `${favoriteItem.value.name} (${format(favoriteItem.value.quantity)})`,
                },
              ]
            : []),
          ...(favoriteClass.value.count > 1
            ? [
                {
                  label: 'Favorite Class',
                  value: `${favoriteClass.value.name} (${favoriteClass.value.count})`,
                },
              ]
            : []),
          ...(veterans.value > 0
            ? [{ label: 'Veterans', value: veterans.value }]
            : []),
        ]
      : []),
  ]);

  const avatar = ref('');

  const changeAvatar = async () => {
    if (!avatarSchema.safeParse(avatar.value).success) {
      // Show an error message or handle invalid URL
      return;
    }
    await userStore.changeAvatar('me', avatar.value);
    changeAvatarDialog.value = false;
    avatar.value = '';
  };

  const changeAvatarDialog = ref(false);
</script>
