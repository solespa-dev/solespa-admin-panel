<template>
  <div
    class="c-order-bar"
    v-ripple
    @click.once="$router.push(`/order/${props.orderItem?.id}#${orderItemNo}`)"
  >
    <div class="prepend">
      <div :class="['status', `bg-${type}`]"></div>
      <div class="body-1">#{{ props.orderItem?.no }}</div>
    </div>
    <div class="body-1">
      <!-- {{ $dayjs(props.orderItem?.createdAt).format("DD.MM.YYYY") }} -->
    </div>
  </div>
</template>

<script lang="ts" setup>
const props = defineProps({
  orderItem: Object as PropType<{
    id: number;
    no: string;
    serviceIds?: number[];
    date: Date;
    branchId: number;
  }>,
  type: {
    type: String as PropType<'warning' | 'error' | 'primary' | 'info' | 'grey'>,
    default: 'primary',
  },
});

const orderItemNo = computed(() => {
  const strs = props.orderItem?.no?.split(' - ') ?? [];
  if (strs?.length < 2) return '';
  return strs[1];
});
</script>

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
  }
}
</style>
