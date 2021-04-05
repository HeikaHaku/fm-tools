<template>
  <v-container fluid fill-height>
    <v-row align="center" justify="center">
      <v-col cols="6">
        <v-card class="px-2 py-2">
          <v-form style="margin-top: 70px; height: auto" @submit.prevent="registerUser" lazy-validation>
            <v-text-field id="name" placeholder="Username" hint="Username" v-model="register.name" :rules="nameRules" required></v-text-field>
            <v-row>
              <v-col cols="6">
                <v-text-field type="email" id="email" placeholder="Email" hint="Email" v-model="register.email" :rules="emailRules" required></v-text-field>
              </v-col>
              <v-col cols="6">
                <v-text-field
                  type="email"
                  id="confirm-email"
                  placeholder="Confirm Email"
                  hint="Confirm Email"
                  v-model="confirmEmail"
                  :rules="[...emailRules, confirmEmailRule]"
                  required
                ></v-text-field>
              </v-col>
            </v-row>
            <v-row>
              <v-col cols="6">
                <v-text-field
                  id="password"
                  v-model="register.password"
                  :append-icon="show_password ? 'mdi-eye' : 'mdi-eye-off'"
                  :type="show_password ? 'text' : 'password'"
                  placeholder="Password"
                  hint="Password"
                  :rules="passwordRules"
                  class="mb-6"
                  @click:append="show_password = !show_password"
                ></v-text-field>
              </v-col>
              <v-col cols="6">
                <v-text-field
                  id="confirm-password"
                  v-model="confirmPassword"
                  :append-icon="show_c_password ? 'mdi-eye' : 'mdi-eye-off'"
                  :type="show_c_password ? 'text' : 'password'"
                  placeholder="Confirm Password"
                  hint="Confirm Password"
                  :rules="[...passwordRules, confirmPasswordRule]"
                  class="mb-6"
                  @click:append="show_c_password = !show_c_password"
                ></v-text-field>
              </v-col>
            </v-row>
            <p>
              Already have an account?
              <router-link class="pl-2" to="/login"> Sign In </router-link>
              <!-- Sign in button -->
              <center>
                <v-btn block color="primary" class="w-74 my-4" width="74px" type="submit"> Sign up </v-btn>
              </center>
            </p>
          </v-form>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script lang="ts">
import { defineComponent, ref, computed } from 'vue';
import { USER_CREATE } from '@/store/actions/user';
import Swal from 'sweetalert2';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';

export default defineComponent({
  setup() {
    const store = useStore();
    const router = useRouter();

    const register = ref({ name: '', email: '', password: '' });
    const [confirmEmail, confirmPassword, show_password, show_c_password] = [ref(''), ref(''), ref(false), ref(false)];

    const confirmPasswordRule = computed(() => (v: string): boolean | string => v === register.value.password || 'Password does not match.');
    const confirmEmailRule = computed(() => (v: string): boolean | string => v === register.value.email || 'Email does not match.');

    const nameRules = [(v: string): boolean | string => !!v || 'Username is required.'];
    const emailRules = [
      (v: string): boolean | string => !!v || 'E-mail is required.',
      (v: string): boolean | string => /.+@.+\..+/.test(v) || 'E-mail must be valid.',
    ];
    const passwordRules = [
      (v: string): boolean | string => !!v || 'Password is required.',
      (v: string): boolean | string => (v && v.length >= 6) || 'Password must be at least 6 characters.',
    ];

    const registerUser = () => {
      store
        .dispatch(USER_CREATE, register.value)
        .then(() => {
          Swal.fire('Success', 'Registration Was Successful', 'success').then(() => router.push('/'));
        })
        .catch((err) => {
          Swal.fire('Error', 'Something Went Wrong.', 'error');
          console.error(err);
        });
    };

    return {
      register,
      confirmEmail,
      confirmPassword,
      show_password,
      show_c_password,

      confirmPasswordRule,
      confirmEmailRule,

      nameRules,
      emailRules,
      passwordRules,

      registerUser,
    };
  },
});
</script>
