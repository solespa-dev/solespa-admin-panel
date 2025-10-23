<template>
  <CHContainer
    :class="['c-task-bar']"
    v-ripple="!disabled"
    @click="
      disabled
        ? undefined
        : $router.push(
            `/staff-portal/pending/${qc ? 'qc' : 'complete'}/${props.task?.id}`
          )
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
      <div class="d-flex flex-column w-100">
        <div class="d-flex justify-space-between mb-1">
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
          <v-chip
            v-if="$dayjs(task?.dueDate).diff($dayjs(), 'day') == 0"
            class="font-weight-semibold"
            color="warning"
            size="small"
          >
            Today !!
          </v-chip>
          <v-chip
            v-else
            size="x-small"
            class="font-weight-semibold"
            :color="
              $dayjs(task?.dueDate).diff($dayjs(), 'day') < 0
                ? 'error'
                : 'green'
            "
          >
            {{ $dayjs(task?.dueDate).diff($dayjs(), 'day') }} Days
          </v-chip>
        </div>
        <div v-if="props.task?.serviceNames">
          <div
            class="text-body-2 d-flex"
            v-for="(sn, index) in props.task?.serviceNames"
          >
            <div class="mr-2">{{ index + 1 }}.</div>
            <div>{{ sn }}</div>
          </div>
        </div>
        <div class="text-body-2">{{ props.task?.serviceName }}</div>
        <div class="text-caption rack-text mt-1">
          {{ props.task?.rackName ?? 'Off Rack' }}
        </div>
        <div class="text-caption text-end mt-1" v-if="props.task?.qcBy">
          Reject By: {{ props.task?.qcBy }}
        </div>
      </div>
    </div>
  </CHContainer>
</template>

<script lang="ts" setup>
import type { StaffPortalTUQCDTO } from '@stealzone/shared';

const props = defineProps({
  task: Object as PropType<StaffPortalTUQCDTO>,
  disabled: Boolean,
  qc: Boolean,
});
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
  min-height: 90px;
  height: 90px;
  min-width: 90px;
  width: 90px;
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
