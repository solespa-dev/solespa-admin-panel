<template>
  <CHDialog v-if="props.order?.canceledAt == null">
    <template #activator="{ props: activator }">
      <v-list-item v-bind="activator">
        <div class="d-flex align-center">
          <v-icon class="mr-3" size="18"
            >mdi-account-arrow-right-outline</v-icon
          >
          <div class="body-1">Pickup</div>
        </div>
      </v-list-item>
    </template>
    <OrderPickupCard :code="props.order?.encryptCode" />
  </CHDialog>
</template>

<style lang="scss" scoped></style>

<script setup lang="ts">
const props = defineProps({ order: Object as PropType<Order> });
</script>
