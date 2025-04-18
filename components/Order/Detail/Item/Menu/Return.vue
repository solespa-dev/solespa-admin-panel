<template>
  <CHDialog text="Return" width="1000" color="warning">
    <template #activator="{ props: activator }">
      <v-list-item v-bind="activator">
        <div class="d-flex align-center">
          <v-icon class="mr-3" size="18" color="error">
            mdi-clipboard-arrow-down-outline
          </v-icon>
          <div class="body-1" :style="{ color: '#F44336' }">Return</div>
        </div>
      </v-list-item>
    </template>
    <OrderDetailItemReturn :orderItem="props.item" />
  </CHDialog>
</template>

<style lang="scss" scoped></style>

<script setup lang="ts">
import type { OrderItemDTO } from '@stealzone/shared';

const props = defineProps({ item: Object as PropType<OrderItemDTO> });
</script>
