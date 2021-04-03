<template>
  <v-container fluid fill-height>
    <v-row justify="center" align="center">
      <v-col cols="6">
        <v-card class="px-2 py-2">
          <v-form v-model="valid" style="margin-top: 70px; height: auto" @submit.prevent="loginUser">
            <v-text-field v-model="login.name" id="username" class="mb-5" placeholder="Username" hint="Username"> </v-text-field>
            <v-text-field
              v-model="login.password"
              :append-icon="show_password ? 'mdi-eye' : 'mdi-eye-off'"
              :type="show_password ? 'text' : 'password'"
              class="mb-5"
              placeholder="Password"
              hint="Username"
              @click:append="show_password = !show_password"
            >
            </v-text-field>
            <center>
              <p>
                Don't have an account?
                <router-link class="pl-2" to="/register"> Sign Up </router-link>
              </p>
              <v-btn block color="primary" class="w-74 my-4" width="74px" type="submit"> Sign in </v-btn>
              <p>
                <small>
                  <router-link to="reset/password">Forgot your password?</router-link>
                </small>
              </p>
            </center>
          </v-form>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import { useStore } from 'vuex';
import { useRoute, useRouter } from 'vue-router';
import Swal from 'sweetalert2';
import { AUTH_REQUEST } from '@/store/actions/auth';

export default defineComponent({
  setup() {
    const login = ref({ name: '', password: '' });

    const valid = ref(false);
    const show_password = ref(false);

    const store = useStore();

    const route = useRoute();
    const router = useRouter();

    const loginUser = (): void => {
      store.dispatch(AUTH_REQUEST, login.value).then(() => {
        Swal.fire('Success', 'Login Successful.', 'success')
          .then(() => {
            const redirect = route.query.redirect || '/';
            router.push(redirect.toString());
          })
          .catch((err) => {
            Swal.fire('Error', 'Something Went Wrong.', 'error');
            console.error(err);
          });
      });
    };

    return {
      login,
      valid,
      show_password,
      loginUser,
    };
  },
});
</script>

<style lang="scss" scoped>
Login {
  height: 100%;
}
</style>
