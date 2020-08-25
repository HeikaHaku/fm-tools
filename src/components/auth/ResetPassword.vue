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
import { Vue, Component } from 'vue-property-decorator';
import { RESET_PASSWORD, VERIFY_RESET_PASSWORD } from '@/store/actions/auth';
//import Swal from 'sweetalert2';

@Component
export default class ResetPassword extends Vue {
  username = '';
  token = '';
  valid = null;

  password = '';
  confirmPassword = '';
  show_password = false;
  show_c_password = false;

  get confirmPasswordRule() {
    return (v: string): boolean | string => v === this.password || 'Password does not match.';
  }

  passwordRules: CallableFunction[] = [
    (v: string): boolean | string => !!v || 'Password is required.',
    (v: string): boolean | string => (v && v.length >= 6) || 'Password must be at least 6 characters.',
  ];

  mounted(): void {
    this.username = this.$route.query?.username?.toString() || '';
    this.token = this.$route.query?.token?.toString() || '';
  }

  requestPasswordReset(): void {
    this.$store
      .dispatch(RESET_PASSWORD, this.username)
      .then(() => {
        this.$swal('Success', 'Your request for a Password Reset has completed successfully. Please check your email and follow all instructions.', 'success');
      })
      .catch(() => {
        this.$swal('Error', 'Something has gone wrong.', 'error');
      });
  }

  resetPassword(): void {
    this.$store
      .dispatch(VERIFY_RESET_PASSWORD, { username: this.username, token: this.token, password: this.password })
      .then(() => {
        this.$swal('Success', 'Your password has been successfully reset. Please login with your new password.', 'success').then(() => {
          this.$router.push('/login');
        });
      })
      .catch(() => {
        this.$swal('Error', 'Something has gone wrong.', 'error');
      });
  }

  /*loginUser(): void {
    this.$store
      .dispatch(AUTH_REQUEST, this.login)
      .then(() => {
        this.$swal('Success', 'Login Successful.', 'success').then(() => {
          const redirect = this.$route.query.redirect || '/';
          this.$router.push(redirect.toString());
        });
      })
      .catch((err) => {
        this.$swal('Error', 'Something Went Wrong.', 'error');
        console.error(err);
      });
  }*/
}
</script>

<style lang="scss" scoped>
Login {
  height: 100%;
}
</style>
