<template>
  <div class="c-item">
    <div class="c-title text-body-1 font-weight-semibold">
      <div class="d-flex gap-8">
        <div>#{{ props.existingOrder ? item?.no : props.index + 1 }}</div>
        <div v-if="!expandBody">{{ props.item?.itemCategory?.name }}</div>
      </div>
      <div>{{ itemTotalPrice?.toFixed(2) }}</div>
    </div>
    <div v-if="_isEmpty(service)" class="text-body-2 text-red">Empty</div>
    <div
      v-else
      class="c-service text-body-2"
      v-for="(serviceOption, i) in service"
    >
      <div class="service">
        <div class="name">
          {{ expandBody ? `service ${i + 1}` : serviceOption.service.name }}
        </div>
        <div class="amount">
          {{
            serviceOption.price > 0 ? serviceOption.price.toFixed(2) : 'Free'
          }}
        </div>
      </div>
      <div
        class="service-option"
        v-if="serviceOption.service.enableOption && !expandBody"
      >
        <div class="option text-caption">- {{ serviceOption.name }}</div>
      </div>
    </div>
    <div class="c-service text-body-2" v-if="props.item?.isExpress">
      <div class="service">
        <div class="font-weight-semibold">Express</div>
        <div class="font-weight-semibold">{{ expressFee }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { OrderItemDTO } from '@stealzone/shared';

const props = defineProps({
  item: Object as PropType<OrderItemDTO>,
  index: { default: 0 },
  expandBody: Boolean,
  existingOrder: Boolean,
});

const { expressPrices } = useSharedState();

const expressFee = computed(() => {
  const getExpressFee = (type?: number) =>
    type == 2
      ? expressPrices?.value?.expressFee2
      : expressPrices?.value?.expressFee1;
  return _toNumber(
    getExpressFee(
      _maxBy(props.item?.serviceOption, y =>
        _toNumber(getExpressFee(y.expressType) ?? '10')
      )?.expressType
    ) ?? '10'
  );
});

const service = computed(() => {
  const existingOrderServiceOption = (
    props.item?.orderItemServiceOption ?? []
  ).map(x => ({
    ...x,
    ...x.serviceOption,
    price: x.price,
  }));
  return props.existingOrder
    ? existingOrderServiceOption
    : props.item!.serviceOption;
});

const itemTotalPrice = computed(() => {
  if (props.existingOrder && props.item?.orderItemServiceOption)
    return (
      _sumBy(props.item?.orderItemServiceOption, x => x?.price ?? 0) +
      (props.item?.isExpress ? props.item?.expressFee : 0)
    );
  return (
    _sumBy(props.item!.serviceOption as { price: number }[], x => x.price) +
    (props.item?.isExpress ? _toNumber(expressFee.value ?? 10) : 0)
  );
});
</script>

<style lang="scss" scoped>
.c-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  .c-title {
    display: flex;
    gap: 20px;
    justify-content: space-between;
  }
}
</style>
