<template>
  <div class="d-flex flex-column overflow-hidden h-100">
    <CHContainer width-free class="px-0 py-3">
      <StaffPortalTaskInnerTab v-model="tab" :tabs></StaffPortalTaskInnerTab>
    </CHContainer>

    <StaffPortalTaskListContainer
      :tasks
      :status
      v-slot="{ task }"
      group-by="dueDate"
      class="flex-1"
    >
      <StaffPortalTaskTUQCBar :task></StaffPortalTaskTUQCBar>
    </StaffPortalTaskListContainer>
  </div>
</template>

<script lang="ts" setup>
import type { StaffPortalTUQCDTO } from '@stealzone/shared';

const tab = ref('all');
const tabs = computed(() => [
  { title: 'All', value: 'all', amount: data?.value?.length },
  { title: 'Overdue', value: 'overdue', amount: overdueTasks?.value?.length },
  { title: 'To Redo', value: 'to-redo', amount: toRedoTasks?.value?.length },
]);

const dayjs = useDayjs();

const key = '/staff-task/staff-portal/task/touch-up';
const { data, status } = useCachedGetFetch<StaffPortalTUQCDTO[]>(key, key, {});

const overdueTasks = computed(() => {
  return data?.value?.filter(
    x => x?.dueDate && dayjs(x?.dueDate).diff(dayjs(), 'day') < 0
  );
});
const toRedoTasks = computed(() => {
  return data?.value?.filter(task => task.isRedoTask);
});

const tasks = computed(() => {
  if (tab.value === 'overdue') return overdueTasks.value;
  if (tab.value === 'to-redo') return toRedoTasks.value;
  return data?.value;
});
</script>

<style lang="scss" scoped></style>
