<template>
  <v-container fluid fill-height>
    <v-row align="center" justify="center">
      <v-progress-circular indeterminate v-if="$store.getters.authStatus === 'loading'"></v-progress-circular>
      <v-card v-else class="pa-16">
        <v-form ref="form" @submit.prevent="fetchUser">
          <v-text-field v-model="username" id="username" class="mb-5" placeholder="Username" hint="Username" clearable> </v-text-field>
          <v-btn block color="primary" class="w-74 my-4" type="submit" :disabled="!username"> Find Member </v-btn>
        </v-form>
      </v-card>
    </v-row>
  </v-container>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator';
import { ADMIN_USER_REQUEST } from '@/store/actions/admin';
@Component
export default class FindMember extends Vue {
  user = {};
  username = '';
  currencies: { name: string; currency: number }[] = [];
  originalCurrencies: { [name: string]: number } = {};

  fetchUser(): void {
    this.$store
      .dispatch(ADMIN_USER_REQUEST, this.username)
      .then((resp) => {
        (this.$refs.form as HTMLFormElement).reset();
        this.user = resp.data.user;
        for (const c of (this.user as { characters: unknown[] }).characters as { name: unknown; partners: { name: unknown }[] }[]) {
          (c as { original?: unknown }).original = JSON.parse(JSON.stringify(c.name));
          for (const p of c.partners) {
            (p as { original?: unknown }).original = JSON.parse(JSON.stringify(p.name));
          }
        }
        for (const c of Object.entries((this.user as { currencies: unknown[] }).currencies)) {
          this.currencies.push({
            name: (c[0] as string).charAt(0).toUpperCase() + (c[0] as string).slice(1),
            currency: c[1] as number,
          });
          this.originalCurrencies[(c[0] as string).charAt(0).toUpperCase() + (c[0] as string).slice(1)] = c[1] as number;
        }
        //this.memberTab = 'tab-Edit Member';
        this.$emit('user', this.user);
        this.$emit('currencies', this.currencies);
        this.$emit('original', this.originalCurrencies);
        this.$emit('submit', 'tab-Edit Member');
      })
      .catch((err) => {
        console.log(err);
        this.$swal('Error', 'User Not Found.', 'error');
      });
  }
}
</script>
