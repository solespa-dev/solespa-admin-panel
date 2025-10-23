<template>
  <div class="d-flex flex-column overflow-hidden h-100">
    <CHContainer class="pb-0">
      <StaffPortalTaskPrecondition />
    </CHContainer>
    <CHContainer width-free class="px-0 py-3">
      <StaffPortalTaskInnerTab v-model="tab" :tabs></StaffPortalTaskInnerTab>
    </CHContainer>

    <StaffPortalTaskListContainer :tasks :status v-slot="{ task }">
      <StaffPortalTaskBlockTimeBar
        v-if="task.isBlockTime"
        :id="task.id"
        :task="task"
      />
      <StaffPortalTaskNewBar v-else :task></StaffPortalTaskNewBar>
    </StaffPortalTaskListContainer>
  </div>
</template>

<script lang="ts" setup>
import type { StaffPortalTaskDTO } from '@stealzone/shared';

const tab = ref('all');
const tabs = computed(() => [
  { title: 'All', value: 'all', amount: data?.value?.length },
  { title: 'Express', value: 'express', amount: expressTasks.value?.length },
  { title: 'To Redo', value: 'to-redo', amount: toRedoTasks.value?.length },
  {
    title: 'In Progress',
    value: 'in-progress',
    amount: inProgressTasks.value?.length,
  },
]);


const key = '/staff-task/staff-portal/task/to-do';
const { data, status } = useCachedGetFetch<StaffPortalTaskDTO[]>(key, key, {});


const inProgressTasks = computed(() =>
  data?.value?.filter(x => x.status !== 'P ')
);

const expressTasks = computed(() => data?.value?.filter(x => x.isExpress));

const toRedoTasks = computed(() => data?.value?.filter(x => x.isRedoTask));

const tasks = computed(() => {
  if (tab.value === 'in-progress') return inProgressTasks.value;
  if (tab.value === 'express') return expressTasks.value;
  if (tab.value === 'to-redo') return toRedoTasks.value;
  return data?.value;
});

</script>

<style lang="scss" scoped></style>
