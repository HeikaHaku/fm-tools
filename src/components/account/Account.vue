<template>
  <v-container fluid fill-height>
    <v-row align="center" justify="center" no-gutters>
      <v-card class="pa-16" width="600">
        <v-form>
          <v-text-field readonly disabled v-model="profile.name" label="Username"></v-text-field>
          <v-text-field readonly disabled v-model="profile.email" label="Email Address"></v-text-field>
          <v-text-field readonly disabled v-model="profile.role" label="Role"></v-text-field>
          <v-divider></v-divider>
          <center class="pt-2">Currency</center>
          <v-data-table :headers="headers" :items="currencies" :hide-default-footer="currencies.length < 10"></v-data-table>
        </v-form>
      </v-card>
    </v-row>
  </v-container>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator';

@Component
export default class Account extends Vue {
  get profile(): unknown {
    return this.$store.getters.getProfile;
  }

  headers: unknown = [
    {
      text: 'Qty',
      align: 'start',
      value: 'currency',
    },
    {
      text: 'Currency Name',
      align: 'end',
      value: 'name',
    },
  ];
  currencies: { name: string; currency: number }[] = [];

  mounted(): void {
    for (const c of Object.entries((this.profile as { currencies: unknown[] }).currencies)) {
      this.currencies.push({
        name: (c[0] as string).charAt(0).toUpperCase() + (c[0] as string).slice(1),
        currency: c[1] as number,
      });
    }
    console.log(this.currencies);
  }
}
</script>

<style scoped lang="scss"></style>
