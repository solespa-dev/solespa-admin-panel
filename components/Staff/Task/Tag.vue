<template>
  <div class="d-flex flex-wrap gap-5">
    <div
      v-if="props.task?.returnedAt"
      class="d-flex align-center c-tag returned-task"
    >
      <div class="type"></div>
      <div class="caption" style="line-height: 100%">Returned</div>
    </div>
    <div
      v-if="props.task?.isRedoTask"
      class="d-flex align-center c-tag returned-task"
    >
      <div class="type"></div>
      <div class="caption" style="line-height: 100%">Rejected</div>
    </div>
    <div
      v-if="props.task?.isManualReassign"
      class="d-flex align-center c-tag returned-task"
    >
      <div class="type"></div>
      <div class="caption" style="line-height: 100%">Reassigned</div>
    </div>
    <div
      v-if="props.task?.isOverdue || props?.task?.isPreviousTaskOverdue"
      class="d-flex align-center c-tag redo-task"
    >
      <div class="type"></div>
      <div class="caption" style="line-height: 100%">Overdue</div>
    </div>
    <div
      v-if="props.task?.isTouchUpOverdue"
      class="d-flex align-center c-tag redo-task"
    >
      <div class="type"></div>
      <div class="caption" style="line-height: 100%">TU Overdue</div>
    </div>
    <div
      v-if="props.orderItem?.isDateAdjusted"
      class="d-flex align-center c-tag adjusted-task"
    >
      <div class="type"></div>
      <div class="caption" style="line-height: 100%">Adjusted</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { StaffTaskDTO, OrderItemDTO } from '@stealzone/shared';

const props = defineProps({
  task: Object as PropType<StaffTaskDTO>,
  orderItem: Object as PropType<OrderItemDTO>,
});
</script>

<style lang="scss" scoped>
.c-tag {
  gap: 3px;
  padding: 3px;
  padding-right: 5px;
  border-radius: 150px;
  .caption {
    font-weight: 500 !important;
    letter-spacing: 0.5px;
  }
}

.type {
  min-width: 12px;
  min-height: 12px;
  max-width: 12px;
  max-height: 12px;
  border-radius: 150%;
}

.express-task {
  background-color: $primary-light-color;
  color: $primary-color;
  .type {
    background-color: $primary-color;
  }
}

.redo-task {
  background-color: $error-color;
  color: $error-dark-color;
  .type {
    background-color: $error-dark-color;
  }
}

.has-remark-task {
  background-color: $blue-color;
  color: $info-color;
  .type {
    background-color: $info-color;
  }
}

.adjusted-task {
  background-color: $warning-color;
  color: $warning-dark-color;
  .type {
    background-color: $warning-dark-color;
  }
}

.returned-task {
  background-color: $orange-color;
  color: $orange-dark-color;
  .type {
    background-color: $orange-dark-color;
  }
}
</style>
