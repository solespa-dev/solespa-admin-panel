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
          <div class="title-2">{{ props.task?.itemNo }}</div>
          <Icon
            v-if="props.task?.isExpress"
            name="fluent:flash-32-filled"
            style="color: #fbc02d"
            size="18"
          />
          <Icon
            v-if="props.task?.hasRemark"
            class="text-red"
            size="18"
            name="material-symbols:mark-unread-chat-alt-rounded"
          />
        </div>
        <div class="body-1">{{ props.task?.serviceName }}</div>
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
      <!-- <StaffTaskTag :task :orderItem="props.task?.orderItem" /> -->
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

<script lang="ts" setup>
import type { StaffPortalTaskDTO } from '@stealzone/shared';

const props = defineProps({
  task: Object as PropType<StaffPortalTaskDTO>,
  disabled: Boolean,
});
const { staffTaskConvertor } = useStatus();
const status = computed(() => staffTaskConvertor(props.task?.status));
</script>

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
