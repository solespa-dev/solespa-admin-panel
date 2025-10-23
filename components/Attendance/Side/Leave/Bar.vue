<template>
  <div class="c-application" v-for="application in props.applications">
    <div class="d-flex justify-space-between align-center mb-2">
      <h3 class="font-weight-semibold">{{ application?.staff?.name }}</h3>
      <div v-if="application?.rejectedAt" class="text-body-2 text-end">
        <div
          class="mr-2 text-body-2 font-weight-semibold text-error"
          style="white-space: nowrap"
        >
          Rejected
        </div>
        <div
          class="d-flex flex-wrap justify-end text-grey text-caption"
          style="gap: 0 4px"
        >
          <span style="text-align: end; white-space: nowrap">{{
            $dayjs(application?.rejectedAt)?.format('DD.MM.YYYY')
          }}</span>
          <span style="text-align: end; white-space: nowrap">{{
            $dayjs(application?.rejectedAt)?.format('hh:mm a')
          }}</span>
        </div>
      </div>
      <div v-else-if="application?.approvedAt" class="text-body-2 text-end">
        <div
          class="text-body-2 font-weight-semibold text-success"
          style="white-space: nowrap"
        >
          Approved
        </div>
        <div
          class="d-flex flex-wrap justify-end text-grey text-caption"
          style="gap: 0 4px"
        >
          <span style="text-align: end; white-space: nowrap">
            {{ $dayjs(application?.approvedAt)?.format('DD.MM.YYYY') }}
          </span>
          <span style="text-align: end; white-space: nowrap">
            {{ $dayjs(application?.approvedAt)?.format('hh:mm a') }}
          </span>
        </div>
      </div>
      <div class="text-body-2" v-else>
        <div
          class="mr-2 text-body-2 font-weight-semibold text-warning"
          style="white-space: nowrap"
        >
          Pending
        </div>
      </div>
    </div>
    <div class="d-flex justify-space-between flex-wrap">
      <div class="text-body-2 font-weight-semibold">
        {{ application?.type }}
      </div>
      <div class="d-flex flex-column text-body-2 align-end">
        <div>
          {{
            (application?.dates as StaffLeaveDateDTO[])
              .map(x => $dayjs(x.date).format('DD.MM.YYYY (ddd)'))
              ?.join(', ')
          }}
        </div>
        <div v-if="application?.startTime" class="text-caption">
          {{ application?.startTime }} -
          {{ application?.endTime }}
        </div>
      </div>
    </div>
    <div
      class="d-flex justify-space-between flex-wrap mt-1"
      v-if="application?.switchFrom"
    >
      <div class="text-body-2 font-weight-semibold">From:</div>
      <div class="text-body-2">
        {{ $dayjs(application?.switchFrom).format('DD.MM.YYYY (ddd)') }}
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { StaffLeaveDateDTO, StaffLeaveDTO } from '@stealzone/shared';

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
