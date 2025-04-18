<template>
  <div
    class="c-order-bar"
    v-ripple
    @click.once="
      $router.push(
        `/order/${props.orderItem?.order?.id}#${props.orderItem?.no}`
      )
    "
  >
    <div class="prepend">
      <div :class="['status', type]"></div>
      <div class="body-1">
        #{{ props.orderItem?.order?.no }} - {{ props.orderItem?.no }}
      </div>
    </div>
    <div class="body-1">
      <!-- {{ $dayjs(props.orderItem?.createdAt).format("DD.MM.YYYY") }} -->
    </div>
  </div>
</template>
<style lang="scss" scoped>
.c-order-bar {
  display: flex;
  justify-content: space-between;
  background-color: white;
  border-radius: 150px;
  padding: 8px 16px;
  cursor: pointer;
  .prepend {
    display: flex;
    gap: 15px;
    align-items: center;
    .status {
      border-radius: 50%;
      min-width: 16px;
      min-height: 16px;
      transition: background-color 0.3s;
    }
    .primary {
      background-color: $primary-color;
    }
    .error {
      background-color: $error-dark-color;
    }
    .warning {
      background-color: $warning-dark-color;
    }
  }
}
</style>
<script lang="ts" setup>
import type { OrderItemDTO } from '@stealzone/shared';

const props = defineProps({
  orderItem: Object as PropType<OrderItemDTO>,
  type: {
    type: String as PropType<'warning' | 'error' | 'primary'>,
    default: 'primary',
  },
});
</script>
