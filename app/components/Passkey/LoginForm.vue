<template>
  <form @submit.prevent="submit">
    <v-text-field
      label="Email or Username"
      type="text"
      class="mb-4 mt-2"
      required
      :error-messages="errors.identity"
      v-model="identity"
    />

    <div class="flex justify-center">
      <v-btn
        type="submit"
        color="primary"
        class="justify-center w-48"
        :rounded="1"
        :disabled="!meta.valid"
      >
        Login with Passkey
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

  const { value: identity } = useField<string>('identity', undefined, {
    syncVModel: 'identity',
    validateOnMount: Boolean(i.value),
  });

  const submit = handleSubmit(props.submit);
</script>
