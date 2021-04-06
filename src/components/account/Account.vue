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
                <template v-slot:append v-if="email !== profile.email">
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
import { defineComponent, ref, watch, onMounted, computed } from 'vue';
import { CHANGE_PASSWORD, CHANGE_EMAIL } from '@/store/actions/auth';
import { getStoreUtils } from '@/composables/store';
import { useRoute } from 'vue-router';
import { useStore } from 'vuex';
import Swal from 'sweetalert2';

export default defineComponent({
  setup() {
    const route = useRoute();
    const store = useStore();

    const [password, new_password, confirmPassword, c_password, show_password, show_c_password, show_n_password, email, tab] = [
      ref(''),
      ref(''),
      ref(''),
      ref(null),
      ref(false),
      ref(false),
      ref(false),
      ref(''),
      ref('tab-Currency'),
    ];

    const changePass = ref(null);

    const { profile } = getStoreUtils();

    const confirmPasswordRule = computed(() => (v: string): boolean | string => v === new_password.value || 'Password does not match.');

    const passwordRules = [
      (v: string): boolean | string => !!v || 'Password is required.',
      (v: string): boolean | string => (v && v.length >= 6) || 'Password must be at least 6 characters.',
      (v: string): boolean | string => (v && v !== password.value) || 'New Password cannot be the same as your current password.',
    ];

    const headers = ref([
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
    ]);

    const currencies = ref([] as { name: string; currency: number }[]);

    const reset = () => {
      email.value = profile.value.email;
      (changePass.value as any).reset();
    };

    const changePassword = () => {
      if (c_password.value) {
        store
          .dispatch(CHANGE_PASSWORD, { password: password.value, new_pasword: new_password.value })
          .then(() => {
            Swal.fire('Success', 'Password Changed Successfully.', 'success').then(() => {
              (changePass.value as any).reset();
            });
          })
          .catch(() => {
            Swal.fire('Error', 'Something has gone wrong.', 'error');
          });
      }
    };

    const changeEmail = () => {
      store
        .dispatch(CHANGE_EMAIL, { password: password.value, new_email: email.value })
        .then(() => {
          Swal.fire('Success', 'Email Change has been requested. Please check your email.', 'success');
        })
        .catch(() => {
          Swal.fire('Error', 'Something has gone wrong.', 'error');
        });
    };

    onMounted(() => {
      email.value = profile.value.email;
      for (const c of Object.entries(profile.value.currencies)) {
        currencies.value.push({
          name: c[0].charAt(0).toUpperCase() + c[0].slice(1),
          currency: c[1] as number,
        });
      }
    });

    watch(() => route.path, reset);

    return {
      password,
      new_password,
      confirmPassword,
      c_password,
      show_password,
      show_c_password,
      show_n_password,
      email,
      tab,
      changePass,
      profile,
      confirmPasswordRule,
      passwordRules,
      headers,
      currencies,
      reset,
      changePassword,
      changeEmail,
    };
  },
});
</script>

<style scoped lang="scss"></style>
