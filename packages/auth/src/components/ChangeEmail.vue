<script lang="ts" setup>
import { VERIFY_CHANGE_EMAIL } from '@fm-tools/core/store/actions';
import { onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import Swal from 'sweetalert2';
import { useStore } from 'vuex';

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
        Swal.fire('Success', 'Your email has been changed.', 'success').then(() => {
          router.push('/profile');
        });
      })
      .catch(() => {
        Swal.fire('Error', 'Something has gone wrong.', 'error').then(() => router.push('/profile'));
      });
  } else router.push('/profile');
});
</script>
