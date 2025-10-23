<template>
  <CHContainer class="c-order-info pt-2">
    <div class="c-order-prepend">
      <div class="flex-1">
        <div class="c-identity justify-space-between mb-1">
          <h2 style="line-height: 110%">#{{ props.order.no }}</h2>
          <div class="d-flex gap-5">
            <OrderChip :status="order?.status" />
            <CoreChip type="dangerous" small v-if="order?.refundedAt != null">
              Refunded
            </CoreChip>
          </div>
        </div>
        <div class="subtitle-2">
          {{ $dayjs(props.order.createdAt).format('DD.MM.YYYY, hh:mm a') }}
        </div>
      </div>
    </div>
    <div class="c-order-append">
      <div class="order-info">
        <div>
          <OrderDetailBaseInfo label="Sold by">
            {{ props.order.staff?.name }}
          </OrderDetailBaseInfo>
          <OrderDetailBaseInfo label="Paid via">
            {{ props.order?.payment?.paymentMethod.name }}
          </OrderDetailBaseInfo>
        </div>
        <div>
          <OrderDetailBaseInfo label="Est. Completion Date">
            {{ $dayjs(props.order.estimatedDueDate).format('DD.MM.YYYY') }}
          </OrderDetailBaseInfo>
          <OrderDetailBaseInfo label="All Item Picked Up">
            <CoreIndicatorBoolean :value="!props.order?.isNotCompletedPickup" />
          </OrderDetailBaseInfo>
          <OrderDetailBaseInfo label="Receipt Sent">
            <CoreIndicatorBoolean :value="props.order?.receiptSentAt != null" />
          </OrderDetailBaseInfo>
          <OrderDetailBaseInfo label="Pickup Message Sent">
            <CoreIndicatorBoolean
              :value="props.order?.pickupMessageSentAt != null"
            />
          </OrderDetailBaseInfo>
        </div>
      </div>
      <CustomerCard :customer="props.order.customer" />
      <slot></slot>
    </div>
  </CHContainer>
</template>

<script setup lang="ts">
import type { OrderDTO } from '@stealzone/shared';

const props = defineProps({
  order: { type: Object as PropType<OrderDTO>, default: {} },
});
</script>

<style lang="scss" scoped>
.c-order-info {
  display: flex;
  flex-direction: column;
  gap: 15px;
  .c-order-prepend {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 20px;
    .c-identity {
      display: flex;
      gap: 2px 10px;
      align-items: center;
      flex-wrap: wrap;
    }
  }
  .c-order-append {
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 15px;
    .order-info {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }
  }
}
</style>
