<template>
  <div class="c-attendance-side">
    <div class="d-flex w-100" v-if="!smAndDown">
      <AttendanceSideTab v-model="tab" />
    </div>
    <div class="mb-3 mb-md-6 c-body">
      <AttendanceSideAttendance
        v-if="tab == 0"
        :staff="props.staff"
        :style="{ minHeight: smAndDown ? '100vh' : undefined }"
      />
      <AttendanceSideLeave
        v-else-if="tab == 1"
        :staff="props.staff"
        :style="{ minHeight: smAndDown ? '100vh' : undefined }"
      />
    </div>
    <CHDialogButton v-if="tab == 0" text="Attendance" style="height: 60px">
      <AttendanceCheckInForm />
    </CHDialogButton>
    <AttendanceSideLeaveIndicatorCard v-else-if="tab == 1" />
  </div>
</template>

<script lang="ts" setup>
import type { StaffDTO } from '@stealzone/shared';

const { smAndDown } = useMediaQuery();

const props = defineProps({ staff: Array<StaffDTO> });
const tab = defineModel('tab', { default: 0 });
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
    @media screen and (min-width: $sm) {
      border-top-right-radius: unset;
    }
  }
}
</style>
