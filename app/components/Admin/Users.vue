<template>
  <div
    class="h-full w-full absolute top-0 left-0 flex flex-col gap-4 justify-center align-center"
  >
    <div class="w-full">
      <v-text-field
        label="Search"
        prepend-inner-icon="mdi-magnify"
        variant="outlined"
        hide-details
        single-line
        v-model="search"
      />
    </div>

    <v-data-table
      :headers="headers"
      :items="data"
      :loading="pending"
      :search="search"
      items-per-page="-1"
      fixed-header
      hover
      class="overflow-y-auto h-full"
    >
      <template #[`item.actions`]="{ item }">
        <span class="flex gap-2 justify-end">
          <ModalAdminUserEdit :user="item" @close="refresh" />
          <ModalAdminUserEditCharacters :user="item" @close="refresh" />
          <ModalAdminUserDelete :user="item" @close="refresh" />
        </span>
      </template>
      <template #[`item.role`]="{ item }">
        <RoleEmblem :role="item.role" />
      </template>
    </v-data-table>
  </div>
</template>

<script lang="ts" setup>
  const store = useUserStore();

  const search = ref('');

  const headers = [
    { title: 'Username', key: 'name' },
    { title: 'Email', key: 'email' },
    { title: 'Role', key: 'role' },
    { title: 'Actions', key: 'actions', align: 'end', sortable: false },
  ] as const;

  const { data, error: _error, pending, refresh } = await store.fetchAll();
</script>
