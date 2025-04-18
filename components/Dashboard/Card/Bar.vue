<template>
  <CHContainer :class="['c-task-bar']">
    <div class="c-header">
      <div class="d-flex flex-column">
        <div class="d-flex gap-8 align-center">
          <div class="title-2">
            #{{ props.task?.orderItem?.order?.no }} -
            {{ props.task?.orderItem?.no }}
          </div>
          <v-icon v-if="props.task?.isExpress" color="yellow-darken-2" size="18"
            >mdi-flash</v-icon
          >
          <v-icon v-if="props.task?.hasRemark" color="red" size="18"
            >mdi-message-bulleted</v-icon
          >
        </div>
        <div class="body-1">
          {{ props.task?.orderItem?.itemCategory?.name }} -
          {{ props.task?.serviceOption?.service?.name }}
        </div>
      </div>
    </div>

    <div class="d-flex align-end gap-5">
      <div class="body-1" style="text-align: end">
        {{ $dayjs(props.task?.estStartedAt).format('hh:mm a') }} -
        {{ $dayjs(props.task?.estEndedAt).format('hh:mm a') }}
        <span style="white-space: nowrap">
          ({{
            $dayjs(props.task?.estEndedAt).diff(
              props.task?.estStartedAt,
              'minute'
            )
          }}
          mins)</span
        >
      </div>
    </div>
    <div class="c-info">
      <div class="d-flex justify-space-between body-2">
        <div>Started At:</div>
        <div>
          {{
            props.task?.startedAt
              ? $dayjs(props.task?.startedAt).format('DD.MM.YYYY hh:mm a')
              : '-'
          }}
        </div>
      </div>
      <div class="d-flex justify-space-between body-2 mt-1">
        <div>Completed At:</div>
        <div>
          {{
            props.task?.completedAt
              ? $dayjs(props.task?.completedAt).format('DD.MM.YYYY hh:mm a')
              : '-'
          }}
        </div>
      </div>
      <div
        class="d-flex justify-space-between body-2 mt-1"
        v-if="props.qcReject || props.touchUp"
      >
        <div>Touch-up At:</div>
        <div>
          {{
            props.task?.touchedUpAt
              ? $dayjs(props.task?.touchedUpAt).format('DD.MM.YYYY hh:mm a')
              : '-'
          }}
        </div>
      </div>
      <div
        class="d-flex justify-space-between body-2 mt-1"
        v-if="props.qcReject"
      >
        <div>Rejected At:</div>
        <div>
          {{
            !_isEmpty(props.task?.staffTaskQcRejectedTracking)
              ? $dayjs(
                  props.task?.staffTaskQcRejectedTracking[0]?.createdAt
                ).format('DD.MM.YYYY hh:mm a')
              : '-'
          }}
        </div>
      </div>
    </div>
  </CHContainer>
</template>
<style lang="scss" scoped>
.c-task-bar {
  border-bottom: 1px solid $grey-color;
  padding-bottom: 15px;
  padding-top: 15px;
  .c-header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 5px;
  }
}

.c-info {
  border: 1px solid $grey-dark-color;
  border-radius: 8px;
  padding: 4px 12px;
  width: 100%;
  margin-top: 12px;
}

.c-remark-remind {
  background-color: red;
  border-radius: 150%;
  width: 12px;
  height: 12px;
}
</style>
<script lang="ts" setup>
import type { StaffTaskDTO } from '@stealzone/shared';

const props = defineProps({
  task: Object as PropType<StaffTaskDTO>,
  touchUp: Boolean,
  qcReject: Boolean,
});
</script>
