<template>
  <v-container fluid fill-height>
    <v-row justify="center" align="center">
      <v-col cols="6">
        <v-card class="px-2 py-2">
          <v-form v-model="valid" style="margin-top: 70px; height: auto;" @submit.prevent="loginUser">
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
                <router-link class="pl-2" to="/register">
                  Sign Up
                </router-link>
              </p>
              <v-btn block color="primary" class="w-74 my-4" width="74px" type="submit">
                Sign in
              </v-btn>
            </center>
          </v-form>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator';
import { AUTH_REQUEST } from '@/store/actions/auth';
//import Swal from 'sweetalert2';

@Component
export default class Login extends Vue {
  login: { name: string; password: string } = {
    name: '',
    password: '',
  };

  valid = false;
  show_password = false;

  /*async loginUser(): Promise<void> {
    try {
      let response = await axios.post('https://db.fm.omnious.org/api/user/login', this.login);
      let token = response.data.token;
      localStorage.setItem('jwt', token);
      if (token) {
        this.$swal('Success', 'Login Successful.', 'success');
        this.$router.push('/');
      }
    } catch (err) {
      this.$swal('Error', 'Something Went Wrong.', 'error');
      console.log(err);
    }
  }*/

  loginUser(): void {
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
  }
}
</script>

<style lang="scss" scoped>
Login {
  height: 100%;
}
</style>
