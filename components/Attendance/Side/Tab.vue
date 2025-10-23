<template>
  <div class="c-tab">
    <div :class="['tab', { 'tab-active': value == 0 }]" @click="value = 0">
      Attendance
    </div>
    <div
      :class="['tab', { 'tab-active': value == 1 }]"
      @click="value = 1"
      v-if="!isIpadPermission"
    >
      Leave
      <v-chip
        v-if="(pendingApplication?.length ?? 0) > 0"
        color="error"
        size="x-small"
        class="ml-2"
        variant="flat"
      >
        {{ pendingApplication?.length }}
      </v-chip>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { StaffLeaveDTO } from '@stealzone/shared';

const value = defineModel('modelValue');
const props = defineProps({ pendingApplication: Array<StaffLeaveDTO> });

const user = useUser();
const isIpadPermission = computed(
  () => user.value?.role?.attendancePermission == 'I'
);
</script>

<style lang="scss" scoped>
.c-tab {
  display: flex;
  border-top-left-radius: $primary-border-radius;
  border-top-right-radius: $primary-border-radius;
  background-color: $primary-light-color;
  @media screen and (min-width: $sm) {
    width: 100%;
  }
  .tab {
    @extend .title-3;
    color: $primary-color;
    flex: 1;
    height: 46px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background-color 0.3s;
    cursor: pointer;
    border-top-left-radius: $primary-border-radius;
    border-top-right-radius: $primary-border-radius;
    min-width: 125px;
    @media screen and (min-width: $xs) {
      min-width: 150px;
    }
    @media screen and (min-width: $sm) {
      min-width: unset;
      flex: 1;
    }
  }
  .tab-active {
    background-color: white;
  }
}
</style>
