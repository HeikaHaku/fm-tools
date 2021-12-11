<template>
  <v-container fluid fill-height>
    <v-row align="center" justify="center">
      <v-col cols="6">
        <v-card class="pa-2">
          <v-form class="fm-form" lazy-validation v-model="valid" @submit.prevent="registerUser">
            <v-text-field id="username" placeholder="Username" hint="Username" :rules="rules.name" required aria-required v-model="register.name" />
            <v-row>
              <v-col cols="6">
                <v-text-field id="email" type="email" placeholder="Email" hint="Email" :rules="rules.email" required aria-required v-model="register.email" />
              </v-col>
              <v-col cols="6">
                <v-text-field
                  id="email_confirm"
                  type="email"
                  placeholder="Confirm Email"
                  hint="Confirm Email"
                  :rules="rules.email.concat(rules.confirmEmail)"
                  required
                  aria-required
                  v-model="confirmEmail"
                />
              </v-col>
            </v-row>
            <v-row>
              <v-col cols="6">
                <v-text-field
                  id="password"
                  class="mb-6"
                  :type="show_password ? 'text' : 'password'"
                  :append-icon="show_password ? 'mdi-eye' : 'mdi-eye-off'"
                  placeholder="Password"
                  hint="Password"
                  :rules="rules.password"
                  required
                  aria-required
                  v-model="register.password"
                  @click:append="show_password = !show_password"
                />
              </v-col>
              <v-col cols="6">
                <v-text-field
                  id="password_confirm"
                  :type="show_c_password ? 'text' : 'password'"
                  :append-icon="show_c_password ? 'mdi-eye' : 'mdi-eye-off'"
                  placeholder="Confirm Password"
                  hint="Confirm Password"
                  :rules="rules.password.concat(rules.confirmPassword)"
                  class="mb-6"
                  v-model="confirmPassword"
                  @click:append="show_c_password = !show_c_password"
                />
              </v-col>
            </v-row>
            <p>
              Already have an account?
              <router-link class="pl-2" to="/login"> Sign In </router-link>
              <v-btn block color="primary" class="w-74 my-4" width="74px" type="submit" :disabled="!valid"> Sign Up </v-btn>
            </p>
          </v-form>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script lang="ts" setup>
import { USER_CREATE } from '@fm-tools/core/store/actions';
import { ref, unref } from 'vue';
import { useRouter } from 'vue-router';
import Swal from 'sweetalert2';
import { useStore } from 'vuex';
import { Rules } from '@fm-tools/core';

const store = useStore();
const router = useRouter();

const valid = ref(false);

const register = ref({ name: '', email: '', password: '' });
const [confirmEmail, confirmPassword, show_password, show_c_password] = [ref(''), ref(''), ref(false), ref(false)];

const rules: Rules = {
  name: [(v) => !!v || 'Username is required'],
  email: [(v) => !!v || 'Email is required.', (v) => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,})+$/.test(v) || 'Email must be valid.'],
  password: [(v) => !!v || 'Password is required.', (v) => (v && v.length >= 6) || 'Password must be at least 6 characters.'],
  confirmEmail: [(v) => v === unref(register).email || 'Email must match.'],
  confirmPassword: [(v) => v === unref(register).password || 'Password must match.'],
};

const registerUser = () =>
  store
    .dispatch(USER_CREATE, unref(register))
    .then(() => Swal.fire('Success', 'Registration Successful.', 'success'))
    .then(() => router.push('/'))
    .catch((err) => {
      Swal.fire('Error', 'Something went wrong.', 'error');
      console.error(err);
    });
</script>

<style lang="scss" scoped>
.fm-form {
  margin-top: 70px;
  height: auto;
}
</style>
