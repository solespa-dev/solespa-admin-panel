<template>
  <div class="d-flex flex-column overflow-hidden h-100">
    <StaffPortalItemListContainer :items="data" :status v-slot="{ item }">
      <StaffPortalItemBar :item></StaffPortalItemBar>
    </StaffPortalItemListContainer>
  </div>
</template>

<script lang="ts" setup>
import type { OrderItemDTO } from '@stealzone/shared';

const reg = useRefreshState('order-item');
const key = '/order-item/staff-portal/pending-arrange';
const { data, status } = useCachedGetFetch<OrderItemDTO[]>(key, key, {
  watch: [reg.state],
});
</script>

<style lang="scss" scoped></style>
