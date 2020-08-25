<script lang="ts">
import { Vue, Component } from 'vue-property-decorator';
import { VERIFY_CHANGE_EMAIL } from '@/store/actions/auth';
//import Swal from 'sweetalert2';

@Component
export default class ChangeEmail extends Vue {
  mounted(): void {
    const username = this.$route.query?.username?.toString() || '';
    const token = this.$route.query?.token?.toString() || '';
    if (username && token) {
      this.$store
        .dispatch(VERIFY_CHANGE_EMAIL, { username: username, token: token })
        .then(() => {
          this.$swal('Success', 'Your Email has been successfully changed.', 'success').then(() => {
            this.$router.push('/profile');
          });
        })
        .catch(() => {
          this.$swal('Error', 'Something has gone wrong.', 'error').then(() => this.$router.push('/profile'));
        });
    } else {
      this.$router.push('/profile');
    }
  }
}
</script>

<style lang="scss" scoped></style>
