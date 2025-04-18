<template>
  <CHContainer
    :class="['c-task-bar']"
    v-ripple="!disabled"
    @click="
      disabled
        ? undefined
        : $router.push(`/staff-portal/task/${props.task?.id}`)
    "
  >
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
      <div
        class="d-flex flex-column gap-5 mb-1 align-end"
        style="max-width: 50%"
      >
        <div class="d-flex gap-5">
          <CoreChip :type="status.type">{{ status.value }}</CoreChip>
        </div>
      </div>
    </div>
    <div class="d-flex justify-space-between align-end gap-5">
      <StaffTaskTag :task :orderItem="props.task?.orderItem" />
      <div class="body-1" style="text-align: end">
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
  &:last-child {
    border-bottom: none;
  }
  .c-header {
    display: flex;
    justify-content: space-between;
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

const props = defineProps({
  task: Object as PropType<StaffTaskDTO>,
  disabled: Boolean,
});
const { staffTaskConvertor } = useStatus();
const status = computed(() => staffTaskConvertor(props.task?.status));
</script>
