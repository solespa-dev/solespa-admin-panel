<template>
  <CHDialog width="800" :disabled="readonly">
    <template #activator="{ props: activator }" :disabled="props.readonly">
      <div
        :class="['c-customer-info pb-5', { 'cursor-pointer': !props.readonly }]"
        v-bind="activator"
        v-ripple="!props.readonly"
      >
        <div class="c-customer-basic">
          <div class="text-body-1 font-weight-semibold text-truncate">
            {{ props.customer?.name ?? '&nbsp' }}
          </div>
          <CoreChip v-if="isNewMember" color="teal" :small="smAndDown">
            New Member
          </CoreChip>
          <CoreChip v-if="props.customer?.isMember" :small="smAndDown">
            Member
          </CoreChip>
        </div>
        <div class="d-flex" v-if="!_isEmpty(props.customer?.person?.fullPhone)">
          <Icon
            size="16"
            style="margin-top: 2px"
            class="mr-2"
            name="material-symbols:phone-android-rounded"
          />
          <div class="text-caption">
            {{ props.customer?.person?.fullPhone ?? '&nbsp' }}
          </div>
        </div>
        <div
          class="d-flex mt-1"
          v-if="!_isEmpty(props.customer?.person?.email)"
        >
          <Icon
            size="16"
            style="margin-top: 2px"
            class="mr-2"
            name="material-symbols:mail"
          />
          <div class="text-caption">
            {{ props.customer?.person?.email ?? '&nbsp' }}
          </div>
        </div>
        <div
          class="d-flex mt-1"
          v-if="!_isEmpty(props.customer?.person?.address?.shortAddress)"
        >
          <Icon
            size="16"
            style="margin-top: 2px"
            class="mr-2"
            name="material-symbols:home-work-rounded"
          />
          <div class="text-caption">
            {{ props.customer?.person?.address?.shortAddress ?? '&nbsp' }}
          </div>
        </div>
        <div
          class="d-flex mt-3"
          style="min-height: 15px; gap: 6px 5px"
          v-if="props.customer?.isMember"
        >
          <div
            v-if="props.customer"
            v-for="(_, i) in promotionPoint"
            :class="['point', { 'point-active': i < data?.balance }]"
          />
        </div>
      </div>
    </template>
    <CustomerPromotionPointCard
      :customer="props.customer"
      :balance="data?.balance"
    />
  </CHDialog>
</template>
<style scoped lang="scss">
.c-customer-info {
  padding: 8px 14px;
  background-color: $grey-color;
  border-radius: $xsallest-border-radius;
  width: 100%;
  @media screen and (min-width: $xs) {
    border-radius: $secondary-border-radius;
    min-height: 45px;
    padding: 10px 16px;
  }
  @media screen and (min-width: $md) {
    border-radius: $secondary-border-radius;
    min-height: 50px;
    padding: 12px 18px;
  }
  @media screen and (min-width: $lg) {
    border-radius: $primary-border-radius;
    min-height: 55px;
    padding: 14px 20px;
  }
  @media screen and (min-width: $xl) {
    border-radius: $primary-border-radius;
    min-height: 60px;
    padding: 16px 22px;
  }
  .c-customer-basic {
    display: flex;
    gap: 5px 15px;
    margin-bottom: 8px;
    align-items: center;
    .member {
      @extend .body-2;
      color: $primary-color;
      background-color: $blue-color;
      border-radius: 150px;
      padding: 4px 15px;
    }
  }
  .point {
    border-radius: 150%;
    background-color: $grey-dark-color;
    width: 10px;
    height: 10px;
    @media screen and (min-width: $lg) {
      width: 15px;
      height: 15px;
    }
  }
  .point-active {
    background-color: $primary-color;
  }
}
</style>
<script setup>
const props = defineProps({
  customer: Object,
  readonly: Boolean,
  isNewMember: Boolean,
});

const { smAndDown } = useMediaQuery();
const promotionPoint = usePromotionPoint();

const { data } = useCachedGetFetch(
  () => `point-tracking/balance/${props.customer?.id}`,
  { watch: [() => props.customer] }
);
</script>
