<template>
  <div class="c-info">
    <!-- <div class="title-2">Item Detail</div> -->
    <div class="c-info-body">
      <!-- <div class="top">
        <OrderDetailBaseInfo label="Express" justify="start" withoutLineHeight>
          <CoreIndicatorBoolean :value="props.item?.isExpress" />
        </OrderDetailBaseInfo>
      </div> -->

      <div v-if="state == 0"></div>
      <OrderDetailBaseActionBar
        class="action-bar"
        v-else-if="state == 2"
        label="Quality Check"
        description="Approve / Reject"
      >
        <CHDialogButton text="Check" width="1000">
          <PendingListReadyCard :item="props.item" />
        </CHDialogButton>
      </OrderDetailBaseActionBar>

      <OrderDetailItemRemark
        class="action-bar"
        :orderItemId="props.item?.id"
        :orderId="props.order?.id"
        default-keep
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { OrderItemDTO, OrderDTO } from '@stealzone/shared';

const props = defineProps({
  item: Object as PropType<OrderItemDTO>,
  order: Object as PropType<OrderDTO>,
  staffOptions: Array,
});

const state = computed(() => {
  // if (props.item?.status == 'Ready For QC') return 2;
  // if(props.item?.status == )
  if (props.item?.approvedAt) return 0;
  if ((props.item?.serviceOption ?? []).every(x => x.latestStaffTask?.completedAt)) {
    if (props.item?.isReadiedToQc) return 2;
  }
  return 3;
});
</script>

<style lang="scss" scoped>
.c-info {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  flex: 1;
  overflow: hidden;
  .c-info-body {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    height: 100%;
    .top {
      padding-bottom: 20px;
    }
    .action-bar {
      margin-bottom: 10px;
    }
    .divider {
      width: 100%;
      height: 1px;
      background-color: $grey-color;
    }
    .bottom {
      height: 100%;
      overflow: auto;
      padding: 5px;
      padding-left: 0;
      display: flex;
      flex-direction: column;
      .c-service {
        display: flex;
        flex-direction: column;
        gap: 3px;
        padding: 12px 0;
        .title-2 {
          line-height: 100%;
        }
      }
    }
  }
}
</style>
