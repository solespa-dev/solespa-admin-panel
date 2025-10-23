<template>
  <div class="c-attendance-side">
    <div class="d-flex w-100" v-if="!smAndDown">
      <AttendanceSideTab
        v-model="tab"
        :pendingApplication="separatedLeave[0]"
      />
    </div>
    <div class="c-body">
      <AttendanceSideAttendance
        v-if="tab == 0"
        :staff="props.staff"
        :style="{ minHeight: smAndDown ? '100vh' : undefined }"
      />
      <AttendanceSideLeave
        v-else-if="tab == 1 && !isIpadPermission"
        :staff="props.staff"
        :pendingApplication="separatedLeave[0]"
        :historyApplication="separatedLeave[1]"
      />
    </div>
    <div v-if="tab == 0 && !hideShowQR" class="mt-4">
      <CHDialog
        button="Show Attendance QR Code"
        button-style="height: 60px; width:100%"
      >
        <AttendanceCheckInForm />
      </CHDialog>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { StaffDTO, StaffLeaveDTO } from '@stealzone/shared';

const { smAndDown } = useMediaQuery();

const props = defineProps({ staff: Array<StaffDTO> });
const tab = defineModel('tab', { default: 0 });

const user = useUser();
const hideShowQR = computed(
  () => user.value?.role?.attendancePermission == 'M'
);
const isIpadPermission = computed(
  () => user.value?.role?.attendancePermission == 'I'
);

const branch = useBranchConfig();
const reg = useRefreshState('staff-leave');
const { data: leaveApplication } = useCachedGetFetch<StaffLeaveDTO[]>(
  () => `/staff-leave/application/${branch.value?.id}`,
  { watch: [reg.state] }
);

const separatedLeave = computed(() =>
  _partition(
    leaveApplication.value ?? [],
    x => x?.approvedAt == null && x?.rejectedAt == null
  )
);
</script>

<style lang="scss" scoped>
.c-attendance-side {
  width: 100%;

  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  .c-body {
    background-color: white;
    border-bottom-left-radius: $primary-border-radius;
    border-bottom-right-radius: $primary-border-radius;
    border-top-right-radius: $primary-border-radius;
    flex: 1;
    width: 100%;
    display: flex;
    overflow: hidden;
    flex-direction: column;
    @media screen and (min-width: $sm) {
      border-top-right-radius: unset;
    }
  }
}
</style>
