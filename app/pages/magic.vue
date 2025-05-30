<script lang="ts" setup>
  const route = useRoute();
  const router = useRouter();

  const userStore = useUserStore();

  const tokenFromQuery = (route.query.token as string | undefined) || '';
  const token = ref(tokenFromQuery);
  const verifying = ref(false);
  const verified = ref(false);
  const message = ref('');

  async function verifyToken() {
    if (!token.value) {
      message.value = 'Please enter a token.';
      return;
    }

    verifying.value = true;
    message.value = '';

    const { data, error } = await userStore.verifyMagicLink(token.value);

    if (error.value) {
      message.value =
        error.value.data?.message ||
        'Verification failed. Invalid or expired token.';
      verifying.value = false;
      return;
    }

    if (data.value?.success) {
      verified.value = true;
      message.value =
        data.value?.message || 'Verification successful. Redirecting...';
      setTimeout(() => {
        router.push('/'); // Redirect to home or desired page
      }, 2_000);
    } else {
      message.value =
        data.value?.message || 'Verification failed. Invalid or expired token.';
    }

    verifying.value = false;
  }

  // Auto-verify if token is present in query
  if (tokenFromQuery) {
    verifyToken();
  }
</script>

<template>
  <v-container class="h-full flex align-center justify-center text-center">
    <v-card class="w-full max-w-[500px] pa-6">
      <v-card-title class="text-h5">
        {{ verified ? 'Success' : 'Verify Magic Link' }}
      </v-card-title>

      <v-card-text>
        <v-alert
          v-if="message"
          :type="verified ? 'success' : 'error'"
          :text="message"
          class="mb-4"
          density="compact"
          border
          variant="tonal"
          elevation="2"
        />

        <v-progess-circular
          v-if="verifying"
          indeterminate
          color="primary"
          class="mb-4"
        />

        <div v-if="!verifying && !verified && !tokenFromQuery">
          <v-text-field
            label="Magic Link Token"
            placeholder="Paste your token here"
            hide-details
            clearable
            v-model="token"
          />
          <v-btn
            color="primary"
            :disabled="!token"
            class="mt-4"
            @click="verifyToken"
            >Verify</v-btn
          >
        </div>

        <div v-if="!verifying && verified">
          <v-icon size="48" color="success">mdi-check-circle</v-icon>
        </div>
      </v-card-text>
    </v-card>
  </v-container>
</template>
