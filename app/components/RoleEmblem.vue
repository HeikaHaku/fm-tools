<template>
  <span class="role-emblem" :style="`--color:${roleColors[role]}`">
    {{ role }}
  </span>
</template>

<script lang="ts" setup>
  defineProps<{ role: RoleType }>();

  const theme = useTheme();

  const roleColors: { [role in RoleType]: string } = {
    Member: theme.current.value.colors.primary,
    Staff: theme.current.value.colors.error,
    Admin: theme.current.value.colors.secondary,
    Root: theme.current.value.colors.warning,
  };
</script>

<style lang="scss" scoped>
  .role-emblem {
    $color: var(--color);
    $bg-color: color-mix(in srgb, $color 20%, transparent);

    display: inline-block;
    padding: 0.25rem 0.5rem;
    border-radius: 0.5rem;
    font-size: 0.75rem;
    font-weight: bold;
    text-align: center;
    text-transform: uppercase;
    color: $color;
    background-color: $bg-color;
  }
</style>
