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
      <div class="d-flex flex-column w-100">
        <div class="d-flex justify-space-between align-center">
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
          <v-chip
            v-if="$dayjs(task?.dueDate).diff($dayjs(), 'day') == 0"
            class="font-weight-semibold"
            color="warning"
            size="small"
          >
            Due Today !!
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
          <div class="body-1" v-for="sn in props.task?.serviceNames">
            {{ sn }}
          </div>
        </div>
        <div class="body-1">{{ props.task?.serviceName }}</div>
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
