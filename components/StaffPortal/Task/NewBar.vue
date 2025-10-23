<template>
  <CHContainer
    :class="['c-task-bar pt-b']"
    v-ripple="!disabled"
    @click="
      disabled
        ? undefined
        : $router.push(`/staff-portal/task/${props.task?.id}`)
    "
  >
    <div class="c-header">
      <div class="c-image">
        <CHObject
          v-if="!_isEmpty(props.task?.mainImageKeys)"
          :objectKey="props.task?.mainImageKeys![0]!"
          hide-action
        />
      </div>
      <div class="d-flex flex-column">
        <div class="d-flex gap-8 align-center">
          <div class="text-body-1 font-weight-bold">
            {{ props.task?.itemNo }}
          </div>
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
        <div class="text-body-2">{{ props.task?.serviceName }}</div>
        <div class="text-caption rack-text">
          {{ props.task?.rackName ?? 'Off Rack' }}
        </div>
        <div class="text-caption text-end mt-1" v-if="props.task?.qcBy">
          Reject By: {{ props.task?.qcBy }}
        </div>
      </div>
    </div>

    <div class="d-flex align-center w-100 justify-space-between">
      <CoreChip :type="status.type" class="px-3 text-caption">
        {{ status.value }}
      </CoreChip>
      <div class="text-caption text-grey">
        {{ $dayjs(props.task?.estStartedAt).format('hh:mm a') }} -
        {{ $dayjs(props.task?.estEndedAt).format('hh:mm a') }}
        <span style="white-space: nowrap">
          ({{
            $dayjs(props.task?.estEndedAt).diff(
              props.task?.estStartedAt,
              'minute'
            )
          }}
          mins)
        </span>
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
  border-bottom: 1px solid $grey-color !important;
  padding-bottom: 15px;
  padding-top: 15px;
  &:last-child {
    border-bottom: none;
  }
  .c-header {
    display: flex;
    margin-bottom: 5px;
    gap: 15px;
  }
}

.c-remark-remind {
  background-color: red;
  border-radius: 150%;
  width: 12px;
  height: 12px;
}
.c-image {
  min-height: 80px;
  min-width: 80px;
  border-radius: $secondary-border-radius;
  overflow: hidden;
}
.rack-text {
  position: relative;
  padding-left: 8px;
  margin-top: 2px;
  &::after {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    width: 3px;
    height: 100%;
    background-color: $primary-color;
  }
}
</style>
