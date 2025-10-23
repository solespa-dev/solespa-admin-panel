<template>
  <CHContainer :class="['c-task-bar']">
    <div class="c-header">
      <div class="d-flex flex-column">
        <div class="d-flex gap-8 align-center">
          <div class="title-2">
            #{{ props.qc?.orderItem?.order?.no }} -
            {{ props.qc?.orderItem?.no }}
          </div>
        </div>
        <div class="body-1">
          {{ props.qc?.orderItem?.itemCategory?.name }}
        </div>
      </div>
    </div>

    <div class="c-info">
      <div class="d-flex justify-space-between body-2 mt-1">
        <div>QC Due Date:</div>
        <div>{{ $dayjs(props.qc?.dueDate).format('DD.MM.YYYY') }}</div>
      </div>
      <div class="d-flex justify-space-between body-2 mt-1">
        <div>QC At:</div>
        <div>{{ $dayjs(props.qc?.qcAt).format('DD.MM.YYYY hh:mm a') }}</div>
      </div>
    </div>
  </CHContainer>
</template>
<script lang="ts" setup>
import type { QualityCheckDTO } from '@stealzone/shared';

const props = defineProps({ qc: Object as PropType<QualityCheckDTO> });
</script>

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
