<script lang="ts">
import { defineComponent, onMounted } from 'vue';
import { VERIFY_CHANGE_EMAIL } from '@/store/actions/auth';
import Swal from 'sweetalert2';
import { useRoute, useRouter } from 'vue-router';
import { useStore } from 'vuex';

export default defineComponent({
  setup() {
    const route = useRoute();
    const router = useRouter();
    const store = useStore();

    onMounted(() => {
      const username = route.query?.username?.toString() || '';
      const token = route.query?.token?.toString() || '';
      if (username && token) {
        store
          .dispatch(VERIFY_CHANGE_EMAIL, { username, token })
          .then(() => {
            Swal.fire('Success', 'Your Email has been successfully changed.', 'success').then(() => {
              router.push('/profile');
            });
          })
          .catch(() => {
            Swal.fire('Error', 'Something has gone wrong.', 'error').then(() => router.push('/profile'));
          });
      } else router.push('/profile');
    });
  },
});
</script>

<style lang="scss" scoped></style>
