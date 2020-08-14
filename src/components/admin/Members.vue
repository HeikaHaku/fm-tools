<template>
  <v-container fluid fill-height style="background: #2d2d2d;">
    <v-row align="center" justify="center">
      <v-progress-circular indeterminate v-if="$store.getters.authStatus === 'loading'"></v-progress-circular>
      <v-card v-else class="pa-16">
        <v-form v-if="!show_user" @submit.prevent="fetchUser">
          <v-text-field v-model="username" id="username" class="mb-5" placeholder="Username" hint="Username" clearable :rules="nameRules"> </v-text-field>
          <v-btn block color="primary" class="w-74 my-4" width="74px" type="submit">
            Find Member
          </v-btn>
        </v-form>
        <v-form v-else @submit.prevent="updateUser">
          <v-text-field v-model="user.name" id="username" class="mb-5" placeholder="Username" hint="Username" readonly></v-text-field>
          <v-text-field v-model="user.email" id="username" class="mb-5" placeholder="Username" hint="Username" readonly></v-text-field>
          <v-select v-model="user.role" :items="roles" id="Role" class="mb-5" placeholder="Member" hint="Role" :readonly="unAuth"></v-select>
          <v-btn block color="primary" class="w-74 my-4" width="74px" type="submit" :disabled="unAuth">
            Update Member
          </v-btn>
        </v-form>
        <v-btn v-if="show_user" block color="red" class="w-74 my-4" width="74px" @click="reset">
          Go Back
        </v-btn>
      </v-card>
    </v-row>
  </v-container>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator';
import { ADMIN_USER_REQUEST, ADMIN_USER_DELETE, ADMIN_UPDATE_USER } from '@/store/actions/admin';
import { ROLE } from '@/models/nav';

@Component
export default class EditMembers extends Vue {
  username = '';
  user: { name: string; email: string; role: string } = { name: '', email: '', role: '' };
  show_user = false;

  nameRules: CallableFunction[] = [(v: string): boolean | string => !!v || 'Username is required.'];

  fetchUser(): void {
    this.$store
      .dispatch(ADMIN_USER_REQUEST, this.username)
      .then(() => {
        this.user = { ...this.$store.getters.getUser };
        this.show_user = true;
      })
      .catch(() => {
        this.$swal('Error', 'User Not Found.', 'error');
      });
  }

  updateUser(): void {
    this.$store.dispatch(ADMIN_UPDATE_USER, { username: this.username, user: this.user }).then(() => {
      this.$swal('Success', `Member ${this.user.name} Updated Successfully.`, 'success').then(() => this.reset());
    });
  }

  roles = ['Member', 'Staff', 'Admin', 'Root'].filter((a: string) => {
    if (!this.$store.getters.isAuthenticated) return false;
    if (!a) return true;
    if (this.unAuth) return true;
    let role = this.$store.getters.getProfile.role || 'Staff';
    return ROLE[a as never] <= ROLE[role as never];
  });

  get unAuth(): boolean {
    if (this.user.role === 'Root') return true;
    if (!this.$store.getters.isAuthenticated) return true;
    let role = this.$store.getters.getProfile.role;
    return ROLE[this.user.role as never] > ROLE[role as never];
  }

  reset(): void {
    this.username = '';
    this.$store.dispatch(ADMIN_USER_DELETE);
    this.show_user = false;
  }
}
</script>

<style lang="scss" scoped></style>
