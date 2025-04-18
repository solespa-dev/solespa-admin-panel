<template>
  <StaffPortalPageHeader @refresh="handleRefresh">
    Attendance
  </StaffPortalPageHeader>
  <StaffPortalAttendanceLeave
    :availableLeave="availableLeave"
    :staffLeave="staffLeave"
  />
  <StaffPortalAttendance :staffAttendance="staffAttendance" />
</template>
<style lang="scss" scoped></style>
<script lang="ts" setup>
import type { StaffAttendanceDTO, StaffLeaveDTO } from '@stealzone/shared';

useHead({ title: 'Staff Portal - Attendance' });
definePageMeta({ layout: 'staff-portal' });
const reg = useRefreshState('staff-leave');
const _availableLeave = useCachedGetFetch<StaffLeaveDTO[]>(
  '/staff-leave/staff-portal/available-leave',
  { query: { limit: -1 }, watch: [reg.state] }
);
const availableLeave = computed(() => _availableLeave.data.value);

const _staffLeave = useCachedGetFetch<StaffLeaveDTO>(
  'staff-leave/staff-portal',
  {
    query: { limit: -1 },
    watch: [reg.state],
  }
);
const staffLeave = computed(() => _staffLeave.data.value);

const regStaffAttendance = useRefreshState('staff-attendance');
const _staffAttendance = useCachedGetFetch<StaffAttendanceDTO[]>('staff-attendance/staff-portal', {
  query: { limit: -1 },
  watch: [regStaffAttendance.state],
});
const staffAttendance = computed(() => _staffAttendance.data.value);

const handleRefresh = () => {
  _availableLeave.refresh();
  _staffLeave?.refresh();
  _staffAttendance?.refresh(true);
};
</script>
