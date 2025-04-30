<template>
  <StaffPortalTaskListContainer :tasks="data" :status v-slot="{ task }">
    <StaffPortalTaskNewBar :task></StaffPortalTaskNewBar>
  </StaffPortalTaskListContainer>
</template>

<script lang="ts" setup>
import type { StaffPortalTaskDTO } from '@stealzone/shared';

const key = '/staff-task/staff-portal/task/return';
const { data, status } = useCachedGetFetch<StaffPortalTaskDTO[]>(key, key, {});
</script>

<style lang="scss" scoped></style>
