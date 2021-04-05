<template>
  <v-container fluid fill-height>
    <v-row align="center" justify="center" no-gutters>
      <v-card class="pa-16" width="500">
        <v-form>
          <v-text-field readonly disabled v-model="profile.name" label="Username"></v-text-field>
          <v-text-field readonly disabled v-model="profile.email" label="Email Address"></v-text-field>
          <v-text-field readonly disabled v-model="profile.role" label="Role"></v-text-field>
        </v-form>
      </v-card>
    </v-row>
  </v-container>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { getStoreUtils } from '@/composables/store';

export default defineComponent({
  setup() {
    const { profile } = getStoreUtils();
    return { profile };
  },
});
</script>

<style scoped lang="scss"></style>
