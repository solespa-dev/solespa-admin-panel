<template>
  <CHDialog width="1000">
    <template #activator="{ props: activator }">
      <CHContainer v-bind="activator" v-ripple :class="['c-task-bar']">
        <!-- <div @click="$router.push(`/order/${props.task?.orderItem?.order?.id}#${props.task.orderItem?.no}`)"></div> -->
        <div class="c-header">
          <div class="d-flex flex-column w-100">
            <div class="d-flex justify-space-between w-100">
              <div class="d-flex gap-8 align-center">
                <h3 class="font-weight-semibold">
                  #{{ props.task?.orderItem?.order?.no }} -
                  {{ props.task?.orderItem?.no }}
                </h3>
                <Icon
                  v-if="props.task?.isExpress"
                  name="fluent:flash-32-filled"
                  size="18"
                  style="color: #fbc02d"
                />
                <Icon
                  v-if="props.task?.hasRemark"
                  class="text-red"
                  size="18"
                  name="material-symbols:mark-unread-chat-alt-rounded"
                />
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
            <div class="text-body-2">
              {{ props.task?.orderItem?.itemCategory?.name }} -
              {{ props.task?.serviceOption?.service?.name }}
            </div>
          </div>
        </div>
        <div class="d-flex justify-space-between align-end gap-5">
          <StaffTaskTag :task="props.task" :orderItem="props.task?.orderItem" />
        </div>
      </CHContainer>
    </template>
    <StaffTaskCard :staffTaskId="task?.id!" />
  </CHDialog>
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
