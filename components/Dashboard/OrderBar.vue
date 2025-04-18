<template>
  <div
    class="c-order-bar"
    v-ripple
    @click.once="$router.push(`/order/${props?.order?.id}`)"
  >
    <div class="prepend">
      <div class="status"></div>
      <div class="body-1">#{{ props?.order?.no }}</div>
    </div>
    <div class="d-flex gap-10">
      <!-- <div class="body-2">{{ $dayjs(props?.order?.readyForCollectAt).format("DD.MM.YYYY") }}</div> -->
    </div>
  </div>
</template>
<style lang="scss" scoped>
.c-order-bar {
  display: flex;
  align-items: center;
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
      background-color: $success-dark-color;
      transition: background-color 0.3s;
    }
  }
}
</style>
<script lang="ts" setup>
import type { OrderDTO } from '@stealzone/shared';

const props = defineProps({ order: Object as PropType<OrderDTO> });
</script>
