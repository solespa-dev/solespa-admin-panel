<template>
  <StaffPortalTaskListContainer :tasks="data" :status v-slot="{ task }">
    <StaffPortalTaskBlockTimeBar
      v-if="task.isBlockTime"
      :id="task.id"
      :task="task"
    />
    <StaffPortalTaskNewBar v-else :task></StaffPortalTaskNewBar>
  </StaffPortalTaskListContainer>
</template>

<script lang="ts" setup>
import type { StaffPortalTaskDTO } from '@stealzone/shared';

const key = '/staff-task/staff-portal/task/pending';
const { data, status } = useCachedGetFetch<StaffPortalTaskDTO[]>(key, key, {});
</script>

<style lang="scss" scoped></style>
