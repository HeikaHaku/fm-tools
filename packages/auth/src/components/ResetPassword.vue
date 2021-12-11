<template>
  <v-container fluid fill-height>
    <v-row align="center" justify="center">
      <v-col cols="6">
        <v-card class="pa-2">
          <v-form v-if="!token" class="fm-form" v-model="valid">
            <v-text-field class="mb-5" placeholder="Username or Email" hint="Username or Email" :rules="rules.name" v-model="username" />
            <v-btn block color="primary" class="w-74 my-4" width="74px" @click="requestPasswordReset">Request Password Reset</v-btn>
          </v-form>
          <v-form v-else class="fm-form" lazy-validation v-model="valid">
            <v-row>
              <v-col cols="6">
                <v-text-field
                  id="password"
                  :append-icon="show_password ? 'mdi-eye' : 'mdi-eye-off'"
                  :type="show_password ? 'text' : 'password'"
                  placeholder="Password"
                  hint="Password"
                  :rules="rules.password"
                  class="mb-6"
                  v-model="password"
                  @click:append="show_password = !show_password"
                />
              </v-col>
              <v-col cols="6">
                <v-text-field
                  id="password_confirm"
                  :append-icon="show_c_password ? 'mdi-eye' : 'mdi-eye-off'"
                  :type="show_c_password ? 'text' : 'password'"
                  placeholder="Confirm Password"
                  hint="Confirm Password"
                  :rules="rules.password.concat(rules.confirmPassword)"
                  class="mb-6"
                  v-model="confirmPassword"
                  @click:append="show_c_password = !show_c_password"
                />
              </v-col>
            </v-row>
            <v-row>
              <p>
                <v-btn block color="primary" class="w-74 my-4" width="74px" @click="resetPassword">Reset Password</v-btn>
              </p>
            </v-row>
          </v-form>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script lang="ts" setup>
import { RESET_PASSWORD, VERIFY_RESET_PASSWORD } from '@fm-tools/core/store/actions';
import { onMounted, ref, unref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useStore } from 'vuex';
import Swal from 'sweetalert2';
import { Rules } from '@fm-tools/core';

const route = useRoute();
const router = useRouter();
const store = useStore();

const username = ref('');
const token = ref('');
const valid = ref(false);

const password = ref('');
const confirmPassword = ref('');
const show_password = ref(false);
const show_c_password = ref(false);

const rules: Rules = {
  name: [(v) => !!v || 'Username or email are required', (v) => /^\w+([.-]?\w+)*(@\w+([.-]?\w+)*(\.\w{2,})+)?$/.test(v) || 'Email is invalid'],
  password: [(v) => !!v || 'Password is required.', (v) => (v && v.length >= 6) || 'Password must be at least 6 characters.'],
  confirmPassword: [(v) => v === unref(password) || 'Password must match.'],
};

const requestPasswordReset = () => {
  store
    .dispatch(RESET_PASSWORD, { username: unref(username) })
    .then(() => Swal.fire('Success', 'You have requested a password reset. Please check your email and follow the provided instructions.', 'success'))
    .catch(() => Swal.fire('Error', 'Something went wrong.', 'error'));
};

const resetPassword = () => {
  store
    .dispatch(VERIFY_RESET_PASSWORD, { username: unref(username), token: unref(token), password: unref(password) })
    .then(() => Swal.fire('Success', 'Your password has been reset. Please login with your new password.', 'success').then(() => router.push('/login')))
    .catch(() => Swal.fire('Error', 'Something went wrong.', 'error'));
};

onMounted(() => {
  username.value = route.query?.username?.toString() || '';
  token.value = route.query?.token?.toString() || '';
});
</script>
