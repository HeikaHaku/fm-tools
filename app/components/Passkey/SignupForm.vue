<template>
  <form @submit.prevent="submit">
    <v-text-field
      label="Email"
      type="text"
      class="mb-4 mt-2"
      required
      :error-messages="errors.identity"
      v-model="email"
    />

    <v-text-field
      label="Username"
      type="text"
      class="mb-4 mt-2"
      required
      :error-messages="errors.username"
      v-model="username"
    />

    <div class="flex justify-center">
      <v-btn
        type="submit"
        color="primary"
        class="justify-center w-48"
        :rounded="1"
        :disabled="!meta.valid"
      >
        Sign Up with Passkey
      </v-btn>
    </div>
  </form>
</template>

<script lang="ts" setup>
  const props = defineProps<{
    submit: (values: unknown) => void;
  }>();

  const { handleSubmit, meta, errors } = useForm();

  const i = defineModel<string>('identity', { default: '' });

  const { value: email } = useField<string>('identity', undefined, {
    syncVModel: 'identity',
    validateOnMount: Boolean(i.value),
  });

  const { value: username } = useField<string>('username', undefined, {
    keepValueOnUnmount: true,
  });

  const submit = handleSubmit(props.submit);
</script>
