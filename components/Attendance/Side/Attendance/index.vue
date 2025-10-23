<template>
  <div class="c-side-attendance">
    <CHContainer>
      <h3 class="font-weight-semibold">Attendance Today</h3>
    </CHContainer>
    <CHContainer class="subtitle-2 py-0">
      {{ $dayjs().format('dd DD.MM.YYYY') }}
    </CHContainer>
    <CHContainer class="c-section">
      <CoreChip style="width: fit-content" type="success">Attend</CoreChip>
      <div class="body-1" v-for="p in attend">{{ p.staff.name }}</div>
    </CHContainer>
    <CHContainer class="c-section">
      <CoreChip style="width: fit-content" type="warning">Late</CoreChip>
      <div class="body-1" v-for="p in late">{{ p.staff.name }}</div>
    </CHContainer>
    <CHContainer class="c-section">
      <CoreChip style="width: fit-content" type="error">Absent</CoreChip>
      <div class="body-1" v-for="p in absent">{{ p.name }}</div>
    </CHContainer>
  </div>
</template>

<script lang="ts" setup>
import type { StaffDTO } from '@stealzone/shared';

const branch = useBranchConfig();

const staffReg = useRefreshState('staff');
const { data: staffWorkingToday } = useCachedGetFetch<StaffDTO[]>(
  () => `/staff/staff-working-today/${branch.value?.id}`,
  { watch: [staffReg.state] }
);

const reg = useRefreshState('staff-attendance');
const { data } = useCachedGetFetch<any[]>(
  () => `/staff-attendance/today/${branch.value?.id}`,
  { watch: [reg.state] }
);

const attend = computed(() =>
  (data.value ?? [])?.filter(x => x.attendedAt && !x.isLate)
);
const late = computed(() =>
  (data.value ?? [])?.filter(x => x.attendedAt && x.isLate)
);
const staffIds = computed(() => (data.value ?? [])?.map(x => x.staff.id));
const absent = computed(() =>
  (staffWorkingToday.value ?? [])?.filter(
    x => !(staffIds.value ?? [])?.includes(x?.id)
  )
);
</script>

<style lang="scss" scoped>
.c-side-attendance {
  height: 100%;
  width: 100%;
  .c-section {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 24px;
    padding-top: 0;
    padding-bottom: 0;
  }
}
</style>
