<template>
  <CHDialog width="700" :disabled="readOnly">
    <template #activator="{ props: attr }">
      <div
        :class="['c-promotion-code-bar', { 'cursor-pointer': !props.readOnly }]"
        v-bind="attr"
        v-ripple="!readOnly"
      >
        <div class="c-identity">
          <h3 class="" v-if="props.promotion">
            {{ props.promotion?.code }} ({{ value }})
          </h3>
          <CoreChip
            v-if="!props.hideStatus"
            :type="props.promotion?.active ? 'success' : 'error'"
          >
            {{ props.promotion?.active ? 'Active' : 'Inactive' }}
          </CoreChip>
        </div>
        <div
          class="font-weight-semibold text-body-1"
          v-if="props.promotion && !props.hideName"
        >
          {{ props.promotion?.name }}
        </div>
        <div class="text-body-2" v-if="props.promotion && !props.hideService">
          Service: {{ services }}
        </div>
      </div>
    </template>
    <slot />
  </CHDialog>
</template>

<script setup lang="ts">
import type { PromotionCodeDTO } from '@stealzone/shared';

const props = defineProps({
  promotion: Object as PropType<PromotionCodeDTO>,
  hideStatus: Boolean,
  hideService: Boolean,
  hideName: Boolean,
  readOnly: Boolean,
});

const value = computed(() =>
  props.promotion?.isPercentageMode
    ? `${props.promotion.percentage} %`
    : `RM ${props.promotion?.amount}`
);

const services = computed(() => {
  const process = (arr: any[]) => arr.map(x => x.name)?.join(', ');
  const arr = props.promotion?.service ?? [];
  if (arr.length > 10)
    return `${process(arr.slice(0, 10))} (+${arr.length - 10})`;
  return process(arr);
});
</script>

<style lang="scss" scoped>
.c-promotion-code-bar {
  background-color: $grey-color;
  border-radius: $xsallest-border-radius;
  width: 100%;
  min-height: 40px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 10px 16px;
  @media screen and (min-width: $xs) {
    border-radius: $secondary-border-radius;
    min-height: 45px;
    padding: 12px 18px;
  }
  @media screen and (min-width: $md) {
    border-radius: $secondary-border-radius;
    min-height: 50px;
    padding: 14px 20px;
  }
  @media screen and (min-width: $lg) {
    border-radius: $primary-border-radius;
    min-height: 55px;
    padding: 16px 22px;
  }
  @media screen and (min-width: $xl) {
    border-radius: $primary-border-radius;
    min-height: 60px;
    padding: 18px 24px;
  }
  .c-identity {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 15px;
    .code {
      @extend .title-3;
    }
  }
  .title {
    @extend .subtitle-1;
    margin-top: 8px;
    margin-bottom: 4px;
  }
}
</style>
