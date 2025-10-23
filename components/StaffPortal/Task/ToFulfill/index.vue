<template>
  <StaffPortalToFulfillListContainer :items="data" :status v-slot="{ item }">
    <StaffPortalTaskToFulfillBar :orderItem="item" />
  </StaffPortalToFulfillListContainer>
</template>

<script lang="ts" setup>
import type { OrderItemDTO } from '@stealzone/shared';

const key = '/response/staff-portal/to-fulfill';
const { data, status } = useCachedGetFetch<OrderItemDTO[]>(key, key, {});
</script>

<style lang="scss" scoped></style>
