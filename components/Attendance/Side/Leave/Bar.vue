<template>
  <div class="c-application" v-for="application in props.applications">
    <h3 class="mb-2 font-weight-semibold">{{ application?.staff?.name }}</h3>
    <div class="d-flex justify-space-between flex-wrap">
      <div class="text-body-2 font-weight-semibold">
        {{ application?.type }}
      </div>
      <div class="text-body-2">
        {{ $dayjs(application?.date).format('DD.MM.YYYY (ddd)') }}
      </div>
    </div>
    <div
      class="d-flex justify-space-between flex-wrap"
      v-if="application?.switchFrom"
    >
      <div class="text-body-2 font-weight-semibold">From:</div>
      <div class="text-body-2">
        {{ $dayjs(application?.switchFrom).format('DD.MM.YYYY (ddd)') }}
      </div>
    </div>

    <div
      v-if="application?.rejectedAt"
      class="text-body-2 d-flex justify-space-between align-center mt-2"
    >
      <div
        class="mr-2 text-body-2 font-weight-semibold text-error"
        style="white-space: nowrap"
      >
        Rejected At:
      </div>
      <div class="d-flex flex-wrap justify-end" style="gap: 0 4px">
        <span style="text-align: end; white-space: nowrap">{{
          $dayjs(application?.rejectedAt)?.format('DD.MM.YYYY')
        }}</span>
        <span style="text-align: end; white-space: nowrap">{{
          $dayjs(application?.rejectedAt)?.format('hh:mm a')
        }}</span>
      </div>
    </div>
    <div
      v-else-if="application?.approvedAt"
      class="text-body-2 d-flex justify-space-between align-center mt-2"
    >
      <div
        class="mr-2 text-body-2 font-weight-semibold text-success"
        style="white-space: nowrap"
      >
        Approved At:
      </div>
      <div class="d-flex flex-wrap justify-end" style="gap: 0 4px">
        <span style="text-align: end; white-space: nowrap">
          {{ $dayjs(application?.approvedAt)?.format('DD.MM.YYYY') }}
        </span>
        <span style="text-align: end; white-space: nowrap">
          {{ $dayjs(application?.approvedAt)?.format('hh:mm a') }}
        </span>
      </div>
    </div>
    <div
      class="text-body-2 d-flex justify-space-between align-center mt-2"
      v-else
    >
      <div
        class="mr-2 text-body-2 font-weight-semibold text-warning"
        style="white-space: nowrap"
      >
        Pending
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { StaffLeaveDTO } from '@stealzone/shared';

const props = defineProps({ applications: Array<StaffLeaveDTO> });
</script>

<style lang="scss" scoped>
.c-application {
  border-bottom: 2px solid $grey-color;
  padding-bottom: 15px;
  padding-top: 15px;
  &:first-child {
    padding-top: 0;
  }
  &:last-child {
    border-bottom: none;
  }
}
</style>
