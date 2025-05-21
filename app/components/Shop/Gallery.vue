<template>
  <v-container fluid class="overflow-y-auto">
    <v-row dense>
      <v-col
        v-for="shop in shops"
        :key="shop._id"
        cols="12"
        sm="6"
        md="4"
        lg="3"
      >
        <v-card
          class="mx-auto my-2 h-[330px] flex! flex-col"
          max-width="344"
          elevation="6"
        >
          <v-img
            :src="shop.image"
            height="200"
            class="text-on-surface align-end"
            gradient="to bottom, rgba(0, 0, 0, .2), rgba(0, 0, 0, .5)"
          >
            <v-card-title class="text-lg font-semibold px-4 pt-4 text-wrap">
              {{ shop.name }}
            </v-card-title>
          </v-img>

          <v-card-text
            class="text-sm text-on-surface text-wrap px-4 pb-2 max-h-[80px] overflow-y-auto scroll-smooth flex-grow"
          >
            {{ shop.description }}
          </v-card-text>

          <v-card-actions class="pt-0">
            <v-btn
              :to="{ path: '/shop', query: { name: shop.name }, replace: true }"
              color="primary"
              variant="flat"
              class="w-full transition! duration-300 scale-[0.94] hover:scale-[1.02] ease-in-out"
              rounded="1"
            >
              Visit Shop
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script lang="ts" setup>
  defineProps<{
    shops: Shop[];
  }>();
</script>

<style lang="scss" scoped></style>
