<template>
  <CHContainer
    :class="['c-task-bar']"
    v-if="orderItem"
    @click="handleRedirect"
    v-ripple
  >
    <div class="c-header">
      <div>
        <div class="c-image">
          <CHObject
            v-if="orderItem?.imageKey"
            :objectKey="orderItem?.imageKey"
            hide-action
          />
        </div>

        <CoreChip
          :type="statusInfo.type"
          small
          class="mt-2"
          style="max-width: 110px"
        >
          <div class="text-center w-100 text-truncate">
            {{ statusInfo.value }}
          </div>
        </CoreChip>
      </div>

      <div class="d-flex flex-column w-100">
        <div class="d-flex justify-space-between mb-1">
          <div class="d-flex gap-8 align-center">
            <div class="text-body-1 font-weight-bold">#{{ orderItem?.no }}</div>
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
        <div class="text-body-2 gap-8">
          <div style="text-decoration: line-through">
            {{
              $dayjs(orderItem?.initialEstimatedPickupDate).format('DD.MM.YYYY')
            }}
          </div>
          <div class="text-error">
            {{ $dayjs(orderItem?.estimatedPickupDate).format('DD.MM.YYYY') }}
          </div>
        </div>
        <v-spacer></v-spacer>
        <div class="d-flex align-center justify-end gap-5">
          <div class="text-caption">
            <span
              v-if="
                orderItem?.initialEstimatedPickupDate ==
                orderItem?.estimatedPickupDate
              "
              class="text-success font-weight-semibold"
            >
              (On Time)
            </span>
            <span v-else>
              (Delay:
              {{
                $dayjs(orderItem?.estimatedPickupDate).diff(
                  orderItem?.initialEstimatedPickupDate,
                  'day'
                )
              }}
              days)
            </span>
          </div>
          <div
            class="text-body-2 font-weight-semibold text-end"
            v-if="orderItem.status != 'C '"
          >
            <span
              v-if="
                $dayjs(orderItem?.estimatedPickupDate).diff($dayjs(), 'day') ==
                0
              "
              class="text-error"
            >
              Due Today
            </span>
            <span v-else>
              {{ $dayjs(orderItem?.estimatedPickupDate).diff($dayjs(), 'day') }}
              day left
            </span>
          </div>
        </div>
      </div>
    </div>
  </CHContainer>
</template>

<script lang="ts" setup>
import type {
  OrderItemToRespondDTO,
  OrderItemDTO,
  OrderItemStatus,
} from '@stealzone/shared';

const props = defineProps({
  orderItem: Object as PropType<OrderItemToRespondDTO & OrderItemDTO>,
  disabled: Boolean,
  qc: Boolean,
});

const { orderItemConvertor } = useStatus();

const statusInfo = computed(() =>
  orderItemConvertor(props.orderItem?.status as OrderItemStatus)
);

const router = useRouter();

const handleRedirect = () => {
  router.push(`/staff-portal/pending/qc/${props.orderItem?.id}`);
};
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
  min-height: 110px;
  height: 110px;
  min-width: 110px;
  width: 110px;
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
