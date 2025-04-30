<template>
  <CHContainer width-free class="px-0 py-3">
    <StaffPortalTaskInnerTab v-model="tab" :tabs></StaffPortalTaskInnerTab>
  </CHContainer>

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

const tab = ref('all');
const tabs = ref([
  { title: 'All', value: 'all' },
  { title: 'In Progress', value: 'in-progress' },
  { title: 'In Touch Up', value: 'in-touch-up' },
  { title: 'In QC', value: 'in-qc' },
]);

const key = '/staff-task/staff-portal/task/pending';
const { data, status } = useCachedGetFetch<StaffPortalTaskDTO[]>(key, key, {});
</script>

<style lang="scss" scoped></style>
