<template>
  <div
    class="grid grid-cols-[1fr_auto_1fr] h-full w-full absolute top-0 left-0"
  >
    <div
      class="grid grid-rows-[auto_1fr] gap-2 h-full w-full relative overflow-y-auto"
    >
      <ModalAdminClassAdd type="Class" :classes="classes" @close="refresh" />

      <v-data-table
        :headers="classHeaders"
        :items="classes"
        :loading="pending"
        class="overflow-y-auto"
        :items-per-page="-1"
        hover
        fixed-header
        :row-props="
          ({ item }) => ({
            class: item.hidden ? 'bg-cyan-600/20' : '',
          })
        "
      >
        <template #[`item.subclasses`]="{ item }">
          {{ item.subclasses?.length ?? 0 }}
        </template>

        <template #[`item.actions`]="{ item }">
          <span class="flex gap-2">
            <ModalAdminClassEdit
              type="Class"
              :active="item"
              :classes="classes"
              @close="refresh"
            />
            <ModalAdminClassDelete type="Class" :cls="item" @close="refresh" />
          </span>
        </template>
      </v-data-table>
    </div>

    <v-divider vertical class="mx-2" />

    <div
      class="grid grid-rows-[auto_1fr] gap-2 relative h-full w-full overflow-y-auto"
    >
      <ModalAdminClassAdd type="Subclass" :classes="classes" @close="refresh" />

      <v-data-table
        :headers="subclassHeaders"
        :items="subclasses"
        :loading="pending"
        class="overflow-y-auto"
        :items-per-page="-1"
        hover
        fixed-header
        :row-props="
          ({ item }) => ({
            class: item.hidden ? 'bg-cyan-600/20' : '',
          })
        "
      >
        <template #[`item._id`]="{ item }">
          {{ classes.find((c) => c._id === item?.classId)?.name ?? 'N/A' }}
        </template>

        <template #[`item.actions`]="{ item }">
          <span class="flex gap-2">
            <ModalAdminClassEdit
              type="Subclass"
              :classes="classes"
              :active="item"
              v-model:class-id="item.classId"
              @close="refresh"
            />
            <ModalAdminClassDelete
              type="Subclass"
              :cls="item"
              :class-id="item.classId"
              @close="refresh"
            />
          </span>
        </template>
      </v-data-table>
    </div>
  </div>
</template>

<script lang="ts" setup>
  const store = useClassStore();
  // TODO: Handle errors and display them in the UI
  const { data, error: _error, pending, refresh } = await store.fetchAll();

  onMounted(() => refresh());

  const classes = computed(() => data.value ?? []);

  const subclasses = computed(() =>
    classes.value.flatMap((c) =>
      (c.subclasses ?? []).map((s) => ({ ...s, classId: c._id })),
    ),
  );

  const classHeaders = [
    {
      title: 'Class',
      key: 'name',
      align: 'center',
    },
    {
      title: 'Description',
      key: 'description',
      align: 'center',
    },
    {
      title: 'Subclasses',
      key: 'subclasses',
      align: 'center',
    },
    {
      title: 'Actions',
      key: 'actions',
      sortable: false,
      align: 'center',
    },
  ] as const;

  const subclassHeaders = [
    {
      title: 'Subclass',
      key: 'name',
      align: 'center',
    },
    {
      title: 'Description',
      key: 'description',
      align: 'center',
    },
    {
      title: 'Subclass of',
      key: '_id',
      align: 'center',
    },
    {
      title: 'Actions',
      key: 'actions',
      sortable: false,
      align: 'center',
    },
  ] as const;
</script>
