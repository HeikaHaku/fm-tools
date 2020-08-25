<template>
  <v-container fluid fill-height>
    <v-row align="center" justify="center" no-gutters>
      <v-tabs v-model="tab" style="width: 600px; flex: 0">
        <v-tab href="#tab-Currency">My Currencies</v-tab>
        <v-tab href="#tab-Main">My Account</v-tab>
        <v-tab-item value="tab-Currency">
          <v-card class="pa-16" width="600">
            <v-data-table :headers="headers" :items="currencies" :hide-default-footer="currencies.length < 10"></v-data-table>
          </v-card>
        </v-tab-item>
        <v-tab-item value="tab-Main">
          <v-card class="pa-16" width="600">
            <v-form @submit.prevent>
              <v-text-field dense readonly disabled v-model="profile.name" label="Username"></v-text-field>
              <v-text-field dense v-model="email" label="Email Address">
                <template slot="append" v-if="email !== profile.email">
                  <v-tooltip top>
                    <template v-slot:activator="{ on }">
                      <div v-on="on">
                        <v-btn
                          :disabled="!password || email === profile.email"
                          color="#66a"
                          small
                          style="margin-bottom: 0.1em; margin-top: -0.2em"
                          @click="changeEmail"
                        >
                          Change Email
                        </v-btn>
                      </div>
                    </template>
                    <span>{{ password ? 'Change your Email' : 'Enter your current password below.' }}</span>
                  </v-tooltip>
                </template>
              </v-text-field>
              <v-text-field dense readonly disabled v-model="profile.role" label="Role"></v-text-field>
              <v-divider></v-divider>
              <center class="py-2">Change Password</center>
              <v-form v-model="c_password" ref="changePass" @submit.prevent="changePassword">
                <v-text-field
                  id="current-password"
                  v-model="password"
                  dense
                  :append-icon="show_password ? 'mdi-eye' : 'mdi-eye-off'"
                  :type="show_password ? 'text' : 'password'"
                  :rules="[(v) => !!v || 'Password is required.']"
                  label="Current Password"
                  @click:append="show_password = !show_password"
                ></v-text-field>
                <v-text-field
                  id="new-password"
                  v-model="new_password"
                  dense
                  :append-icon="show_n_password ? 'mdi-eye' : 'mdi-eye-off'"
                  :type="show_n_password ? 'text' : 'password'"
                  :rules="passwordRules"
                  label="New Password"
                  @click:append="show_n_password = !show_n_password"
                ></v-text-field>
                <v-text-field
                  id="confirm-password"
                  v-model="confirmPassword"
                  dense
                  :append-icon="show_c_password ? 'mdi-eye' : 'mdi-eye-off'"
                  :type="show_c_password ? 'text' : 'password'"
                  label="Confirm New Password"
                  :rules="[...passwordRules, confirmPasswordRule]"
                  @click:append="show_c_password = !show_c_password"
                ></v-text-field>
                <center class="mb-4">
                  <v-btn small text color="primary" type="submit" :disabled="!c_password">Change Password</v-btn>
                </center>
              </v-form>
            </v-form>
          </v-card>
        </v-tab-item>
      </v-tabs>
    </v-row>
  </v-container>
</template>

<script lang="ts">
import { Vue, Component, Watch } from 'vue-property-decorator';
import { CHANGE_PASSWORD, CHANGE_EMAIL } from '@/store/actions/auth';

@Component
export default class Account extends Vue {
  password = '';
  new_password = '';
  confirmPassword = '';
  c_password = null;
  show_password = false;
  show_c_password = false;
  show_n_password = false;
  email = '';
  tab = 'tab-Currency';

  get confirmPasswordRule() {
    return (v: string): boolean | string => v === this.new_password || 'Password does not match.';
  }

  passwordRules: CallableFunction[] = [
    (v: string): boolean | string => !!v || 'Password is required.',
    (v: string): boolean | string => (v && v.length >= 6) || 'Password must be at least 6 characters.',
    (v: string): boolean | string => (v && v !== this.password) || 'New Password cannot be the same as your current password.',
  ];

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
    this.email = (this.profile as { email: string }).email;
    for (const c of Object.entries((this.profile as { currencies: unknown[] }).currencies)) {
      this.currencies.push({
        name: (c[0] as string).charAt(0).toUpperCase() + (c[0] as string).slice(1),
        currency: c[1] as number,
      });
    }
  }

  @Watch('$route.path')
  reset(): void {
    this.email = (this.profile as { email: string }).email;
    (this.$refs.changePass as HTMLFormElement).reset();
  }

  changePassword(): void {
    if (this.c_password) {
      this.$store
        .dispatch(CHANGE_PASSWORD, { password: this.password, new_password: this.new_password })
        .then(() => {
          this.$swal('Success', 'Password Changed Successfully.', 'success').then(() => {
            (this.$refs.changePass as HTMLFormElement).reset();
          });
        })
        .catch(() => {
          this.$swal('Error', 'Something has gone wrong.', 'error');
        });
    }
  }

  changeEmail(): void {
    console.log('Test');
    this.$store
      .dispatch(CHANGE_EMAIL, { password: this.password, new_email: this.email })
      .then(() => {
        this.$swal('Success', 'Email Change has been requested. Please check your email.', 'success');
      })
      .catch(() => {
        this.$swal('Error', 'Something has gone wrong.', 'error');
      });
  }
}
</script>

<style scoped lang="scss"></style>
