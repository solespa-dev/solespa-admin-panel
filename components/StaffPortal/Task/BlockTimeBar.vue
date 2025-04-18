<template>
  <CHContainer :class="['c-task-bar']">
    <div class="c-header">
      <div class="d-flex flex-column align-center">
        <div class="d-flex gap-8 title-2">Block Time</div>
        <!-- <div class="body-1">Feel tired? Take a rest 😉</div> -->
      </div>
    </div>
    <div class="d-flex justify-center align-end gap-5">
      <div class="subtitle-2" style="text-align: end">
        {{ $dayjs(props.task?.estStartedAt).format('hh:mm a') }} -
        {{ $dayjs(props.task?.estEndedAt).format('hh:mm a') }}
        <span style="white-space: nowrap"
          >({{
            $dayjs(props.task?.estEndedAt).diff(
              props.task?.estStartedAt,
              'minute'
            )
          }}
          mins)</span
        >
      </div>
    </div>
  </CHContainer>
</template>
<style lang="scss" scoped>
.c-task-bar {
  border-bottom: 1px solid $grey-color;
  padding-bottom: 15px;
  padding-top: 15px;
  background-color: $grey-color;
  border: 1px solid $grey-dark-color;
  border-left: 0;
  border-right: 0;
  * {
  }
  .c-header {
    display: flex;
    justify-content: center;
    margin-bottom: 5px;
  }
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

const props = defineProps({ task: Object as PropType<StaffTaskDTO> });
const { staffTaskConvertor } = useStatus();

const status = computed(() => staffTaskConvertor(props.task?.status));
</script>
