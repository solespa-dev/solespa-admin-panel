<template>
  <div class="d-flex flex-column overflow-hidden h-100">
    <CHCalendarHeader
      :cKey
      :weekDates="weekDates"
      :monthStartDate="monthStartDate"
      v-model:month-mode="isMonth"
      v-model:month-index="monthIndex"
      v-model:week-index="weekIndex"
      :mobile-break-point="530"
      class="mt-2"
    />

    <StaffPortalTaskListContainer
      :tasks="data"
      :status
      v-slot="{ task }"
      class="flex-1"
    >
      <StaffPortalTaskNewBar :task></StaffPortalTaskNewBar>
    </StaffPortalTaskListContainer>
  </div>
</template>

<script lang="ts" setup>
import type { StaffPortalTaskDTO } from '@stealzone/shared';

const dayjs = useDayjs();

const monthIndex = ref(dayjs().month());
const monthStartDate = ref(dayjs().month(monthIndex.value).startOf('month'));
watch(
  monthIndex,
  x => {
    monthStartDate.value = dayjs().month(x).startOf('month');
  },
  { immediate: true }
);

const { cKey, start, end } = useCalendar('staff-portal-completed');

const key = '/staff-task/staff-portal/task/completed';
const { data, status } = useCachedGetFetch<StaffPortalTaskDTO[]>(key, key, {
  query: () => ({
    start: start.value?.format('YYYY-MM-DD'),
    end: end.value?.format('YYYY-MM-DD'),
  }),
  watch: [start, end],
});
</script>

<style lang="scss" scoped></style>
