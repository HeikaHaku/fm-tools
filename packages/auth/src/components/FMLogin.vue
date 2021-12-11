<template>
  <v-container fluid fill-height>
    <v-row align="center" justify="center">
      <v-col cols="6" align="center" justify="center">
        <v-card class="pa-2" align="center" justify="center">
          <v-form class="fm-form" lazy-validation v-model="valid" @submit.prevent="loginUser">
            <v-text-field id="username" class="mb-5" placeholder="Username" hint="Username" :rules="rules.name" required aria-required v-model="login.name" />
            <v-text-field
              id="password"
              :append-icon="show_password ? 'mdi-eye' : 'mdi-eye-off'"
              :type="show_password ? 'text' : 'password'"
              class="mb-5"
              placeholder="Password"
              hint="Password"
              :rules="rules.password"
              counter
              required
              aria-required
              v-model="login.password"
              @click:append="show_password = !show_password"
            />

            <p>Don't have an account? <router-link class="pl-2" to="/register"> Sign Up </router-link></p>
            <v-btn block color="primary" class="w-74 my-4" width="74px" type="submit" :disabled="!valid"> Login </v-btn>
            <p>
              <small>
                <router-link to="reset/password">Forgot Password?</router-link>
              </small>
            </p>
          </v-form>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script lang="ts" setup>
import { AUTH_REQUEST } from '@fm-tools/core/store/actions';
import { ref, unref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useStore } from 'vuex';
import Swal from 'sweetalert2';
import { Rules } from '@fm-tools/core';

const login = ref({ name: '', password: '' });
const valid = ref(false);
const show_password = ref(false);
const store = useStore();
const router = useRouter();
const route = useRoute();

const loginUser = (): void => {
  store.dispatch(AUTH_REQUEST, unref(login)).then(() => {
    Swal.fire('Success', 'Login Successful.', 'success')
      .then(() => {
        const redirect = route.query.redirect || '/';
        router.push(redirect.toString());
      })
      .catch((err) => {
        Swal.fire('Error', 'Something went wrong.', 'error');
        console.error(err);
      });
  });
};

const rules: Rules = {
  name: [(v) => !!v || 'Username or email are required', (v) => /^\w+([.-]?\w+)*(@\w+([.-]?\w+)*(\.\w{2,})+)?$/.test(v) || 'Email is invalid'],
  password: [(v) => !!v || 'Password is required', (v) => v.length >= 6 || 'Password must be at least 6 characters'],
};
</script>

<style lang="scss" scoped>
.fm-form {
  margin-top: 70px;
  height: auto;
}
</style>
