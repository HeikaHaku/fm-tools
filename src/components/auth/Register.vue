<template>
  <v-container fluid fill-height>
    <v-row align="center" justify="center">
      <v-col cols="6">
        <v-card class="px-2 py-2">
          <v-form v-model="valid" style="margin-top: 70px; height: auto;" @submit.prevent="registerUser" lazy-validation="true">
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
              <router-link class="pl-2" to="/register">
                Sign In
              </router-link>
              <!-- Sign in button -->
              <center>
                <v-btn block color="primary" class="w-74 my-4" width="74px" type="submit">
                  Sign up
                </v-btn>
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
import { USER_CREATE } from '@/store/actions/user';
//import Swal from 'sweetalert2';

@Component
export default class Register extends Vue {
  register: { name: string; email: string; password: string } = {
    name: '',
    email: '',
    password: '',
  };
  confirmEmail = '';
  confirmPassword = '';
  show_password = false;
  show_c_password = false;

  get confirmPasswordRule() {
    return (v: string): boolean | string => v === this.register.password || 'Password does not match.';
  }

  get confirmEmailRule() {
    return (v: string): boolean | string => v === this.register.email || 'Email does not match.';
  }

  nameRules: CallableFunction[] = [(v: string): boolean | string => !!v || 'Username is required.'];
  emailRules: CallableFunction[] = [
    (v: string): boolean | string => !!v || 'E-mail is required.',
    (v: string): boolean | string => /.+@.+\..+/.test(v) || 'E-mail must be valid.',
  ];
  passwordRules: CallableFunction[] = [
    (v: string): boolean | string => !!v || 'Password is required.',
    (v: string): boolean | string => (v && v.length >= 6) || 'Password must be at least 6 characters.',
  ];

  registerUser(): void {
    this.$store
      .dispatch(USER_CREATE, this.register)
      .then(() => {
        this.$swal('Success', 'Registration Was Successful', 'success').then(() => {
          this.$router.push('/');
        });
      })
      .catch((err) => {
        this.$swal('Error', 'Something Went Wrong.', 'error');
        console.error(err);
      });
  }

  /*async registerUser(): Promise<void> {
    try {
      let response = await axios.post('https://db.fm.omnious.org/api/user/register', this.register);
      console.log(response);
      let token = response.data.token;
      if (token) {
        localStorage.setItem('jwt', token);
        this.$router.push('/login');
        this.$swal('Success', 'Registration Was Successful', 'success');
      } else {
        this.$swal('Error', 'Something Went Wrong', 'error');
      }
    } catch (err) {
      console.log(err);
      let error = err.response;
      if (error.status == 409) {
        this.$swal('Error', error.data.message, 'error');
      } else {
        this.$swal('Error', error.data.err.message, 'error');
      }
    }
  }*/
}
</script>
