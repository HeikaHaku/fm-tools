<template>
  <div class="register">
    <Register />
  </div>
</template>

<script lang="ts">
import { Component, Vue } from 'vue-property-decorator';
import Register from '@/components/auth/Register.vue';

@Component({ components: { Register } })
export default class RegisterView extends Vue {}
</script>
