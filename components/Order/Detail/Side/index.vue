<template>
  <CHCard :class="['flex-1 h-100 pt-2', { 'ml-4': !smAndDown }]">
    <div :class="['d-flex w-100 h-100 overflow-hidden gap-15']">
      <div v-if="!smAndDown || index == null" class="c-item-list">
        <CHContainer class="item-list px-0">
          <OrderDetailSideItem
            v-for="(item, i) in props.order?.orderItem"
            :key="i"
            class="side-item"
            @click="index = i"
            :selected="index == i"
            :order
            :item
            :staffOptions
          />
        </CHContainer>
      </div>
      <OrderDetailItem
        v-if="!smAndDown || index != null"
        :item="selectedItem"
        :index
        :order="props.order"
        :staffOptions="props.staffOptions"
        @back="index = null"
      />
    </div>
  </CHCard>
</template>

<script lang="ts" setup>
import type { OrderDTO, StaffDTO } from '@stealzone/shared';

const props = defineProps({
  order: Object as PropType<OrderDTO>,
  staffOptions: Array as PropType<StaffDTO[]>,
  defaultSelectedItem: String,
});

const { smAndDown } = useMediaQuery();

const orderItemSorted = computed(() =>
  _orderBy(_isArray(props.order?.orderItem) ? props.order?.orderItem : [], x =>
    _toNumber(x.no?.split('/')[0])
  )
);

const index = ref(
  smAndDown.value
    ? null
    : props.defaultSelectedItem
      ? orderItemSorted.value?.findIndex(x => x.no == props.defaultSelectedItem)
      : 0
);

const selectedItem = computed(() =>
  !_isEmpty(orderItemSorted.value) && index.value != null
    ? orderItemSorted.value[index.value]
    : null
);
</script>

<style lang="scss" scoped>
.c-item-list {
  flex: 1;
  .item-list {
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow-y: auto;
    .side-item {
      &:last-child {
        &::after {
          content: none;
        }
      }
    }
  }
}
</style>
