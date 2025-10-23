<template>
  <CHDialog>
    <template #activator="{ props: activator }">
      <CHContainer
        v-bind="activator"
        :class="['c-task-bar']"
        v-ripple="!disabled"
        v-if="orderItem"
      >
        <div class="c-header">
          <div class="c-image">
            <CHObject
              v-if="orderItem?.imageKey"
              :objectKey="orderItem?.imageKey"
              hide-action
            />
          </div>
          <div class="d-flex flex-column w-100">
            <div class="d-flex justify-space-between mb-1">
              <div class="d-flex gap-8 align-center">
                <div class="text-body-1 font-weight-bold">
                  #{{ orderItem?.no }}
                </div>
                <Icon
                  v-if="orderItem?.isExpress"
                  name="fluent:flash-32-filled"
                  style="color: #fbc02d"
                  size="18"
                />
                <Icon
                  v-if="orderItem?.hasRemark"
                  class="text-red"
                  size="18"
                  name="material-symbols:mark-unread-chat-alt-rounded"
                />
              </div>
            </div>
            <div v-if="orderItem?.serviceName" class="text-body-2 d-flex">
              <div>{{ orderItem?.serviceName }}</div>
            </div>
            <v-spacer></v-spacer>
            <div class="mt-2 d-flex align-baseline justify-end gap-10">
              <div class="text-caption">Due Date :</div>
              <div
                :class="[
                  'text-body-1 font-weight-semibold',
                  {
                    'text-error':
                      $dayjs(orderItem?.estimatedPickupDate).isBefore(
                        $dayjs()
                      ) ||
                      $dayjs(orderItem?.estimatedPickupDate).isSame(
                        $dayjs(),
                        'date'
                      ),
                  },
                ]"
              >
                {{
                  $dayjs(orderItem?.estimatedPickupDate)?.isSame(
                    $dayjs(),
                    'date'
                  )
                    ? 'Today'
                    : $dayjs(orderItem?.estimatedPickupDate).format(
                        'DD.MM.YYYY'
                      )
                }}
              </div>
            </div>
          </div>
        </div>
      </CHContainer>
    </template>
    <StaffPortalTaskToRespondForm :orderItem></StaffPortalTaskToRespondForm>
  </CHDialog>
</template>

<script lang="ts" setup>
import type { OrderItemToRespondDTO } from '@stealzone/shared';

const props = defineProps({
  orderItem: Object as PropType<OrderItemToRespondDTO>,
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
