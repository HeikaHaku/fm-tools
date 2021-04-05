<template>
  <v-container fluid fill-height>
    <v-row justify="center" align="center">
      <v-col cols="6">
        <v-card class="px-2 py-2">
          <v-form v-model="valid" style="margin-top: 70px; height: auto" v-if="!token">
            <v-text-field v-model="username" id="username" class="mb-5" placeholder="Username" hint="Username"> </v-text-field>
            <center>
              <v-btn block color="primary" class="w-74 my-4" width="74px" @click="requestPasswordReset"> Reset Password </v-btn>
            </center>
          </v-form>
          <v-form style="margin-top: 70px; height: auto" v-else lazy-validation>
            <v-row>
              <v-col cols="6">
                <v-text-field
                  id="password"
                  v-model="password"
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
              <center>
                <v-btn block color="primary" class="w-74 my-4" width="74px" @click="resetPassword"> Reset Pass </v-btn>
              </center>
            </p>
          </v-form>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script lang="ts">
import { defineComponent, computed, ref, onMounted } from 'vue';
import { RESET_PASSWORD, VERIFY_RESET_PASSWORD } from '@/store/actions/auth';
import Swal from 'sweetalert2';
import { useRoute, useRouter } from 'vue-router';
import { useStore } from 'vuex';

export default defineComponent({
  setup() {
    const route = useRoute();
    const router = useRouter();
    const store = useStore();

    const username = ref('');
    const token = ref('');
    const valid = ref(null);

    const password = ref('');
    const confirmPassword = ref('');
    const show_password = ref(false);
    const show_c_password = ref(false);

    const confirmPasswordRule = computed(() => (v: string): boolean | string => v === password.value || 'Password does not match.');

    const passwordRules = [
      (v: string): boolean | string => !!v || 'Password is required.',
      (v: string): boolean | string => (v && v.length >= 6) || 'Password must be at least 6 characters.',
    ];

    const requestPasswordReset = () => {
      store
        .dispatch(RESET_PASSWORD, username.value)
        .then(() => {
          Swal.fire('Success', 'Your request for a Password Reset has completed successfully. Please check your email and follow all instructions.', 'success');
        })
        .catch(() => {
          Swal.fire('Error', 'Something has gone wrong.', 'error');
        });
    };

    const resetPassword = () => {
      store
        .dispatch(VERIFY_RESET_PASSWORD, { username: username.value, token: token.value, password: password.value })
        .then(() => {
          Swal.fire('Success', 'Your password has been successfully reset. Please login with your new password.', 'success').then(() => {
            router.push('/login');
          });
        })
        .catch(() => {
          Swal.fire('Error', 'Something has gone wrong.', 'error');
        });
    };

    onMounted(() => {
      username.value = route.query?.username?.toString() || '';
      token.value = route.query?.token?.toString() || '';
    });

    return {
      username,
      token,
      valid,

      password,
      confirmPassword,
      show_password,
      show_c_password,

      confirmPasswordRule,
      passwordRules,

      requestPasswordReset,
      resetPassword,
    };
  },
});
</script>

<style lang="scss" scoped></style>
