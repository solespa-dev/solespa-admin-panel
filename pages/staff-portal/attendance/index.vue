<template>
  <StaffPortalPageHeader> Attendance </StaffPortalPageHeader>
  <StaffPortalAttendanceLeave />
  <StaffPortalAttendance :staffAttendance="staffAttendance" />
</template>
<style lang="scss" scoped></style>
<script lang="ts" setup>
import type { StaffAttendanceDTO } from '@stealzone/shared';

useHead({ title: 'Staff Portal - Attendance' });
definePageMeta({ layout: 'staff-portal' });
const reg = useRefreshState('staff-leave');

const regStaffAttendance = useRefreshState('staff-attendance');
const _staffAttendance = useCachedGetFetch<StaffAttendanceDTO[]>(
  'staff-attendance/staff-portal',
  {
    query: { limit: -1 },
    watch: [regStaffAttendance.state],
  }
);
const staffAttendance = computed(() => _staffAttendance.data.value);
</script>
