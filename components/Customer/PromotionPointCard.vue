<template>
  <CHCard>
    <CHContainer class="pb-0">
      <h3>Customer</h3>
    </CHContainer>
    <CHContainer>
      <CustomerCard :customer="props.customer" readonly />
      <div class="title-3 mt-5">Loyalty Stamp</div>
      <div class="c-milestone">
        <PromotionPointBar
          v-for="(item, i) in promotionPoint"
          :index="i + 1"
          :minSpend="item?.minSpend"
          :service="
            item?.service?.name
              ? `${item?.service?.serviceCategory?.itemCategory?.name} - ${item?.service?.name}`
              : undefined
          "
          direction="vertical"
          :status="getPointStatus(i)"
        />
      </div>
    </CHContainer>
  </CHCard>
</template>
<style scoped lang="scss">
.c-milestone {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding-top: 15px;
  padding-bottom: 15px;
  gap: 4px;
  max-height: 480px;
  flex-wrap: wrap;
}
</style>
<script setup lang="ts">
const props = defineProps({
  customer: Object as PropType<Customer>,
  balance: Number,
});

const promotionPoint = usePromotionPoint();
const getPointStatus = (index: number) => {
  if (props.customer == undefined || props.customer?.isMember == false)
    return 'disabled';
  if (index < (props.balance ?? 0)) return 'past';
  return 'future';
};
</script>
