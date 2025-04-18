<template>
  <div :class="['c-cart', { 'without-border-radius': props.existingOrder }]">
    <CHContainer
      :class="[{ 'px-0': props.existingOrder }]"
      v-if="!existingOrder"
    >
      <div class="d-flex justify-space-between">
        <div class="d-flex gap-8 align-center">
          <h3 class="font-weight-semibold">Cart</h3>
          <div class="tag" v-if="!_isEmpty(props.oldOrder)">
            {{ showOldOrder ? 'Old' : 'New' }}
          </div>
        </div>
        <div class="d-flex gap-8 align-center">
          <v-btn
            size="28"
            icon
            flat
            @click="showOldOrder = !showOldOrder"
            color="primary"
            variant="text"
            v-if="!_isEmpty(props.oldOrder)"
          >
            <v-icon size="20"> mdi-swap-horizontal-bold </v-icon>
          </v-btn>
          <v-btn
            size="28"
            icon
            flat
            @click="expand = !expand"
            color="primary"
            variant="text"
          >
            <v-icon size="20">
              mdi-arrow-{{ expand ? 'expand' : 'collapse' }}-horizontal
            </v-icon>
          </v-btn>
        </div>
      </div>
    </CHContainer>
    <CHContainer :class="['c-cart-body pt-0', { 'px-0': props.existingOrder }]">
      <POSCartItem
        v-for="(item, i) in orderItemFormProcessed"
        v-bind="{ item, index: i, expand }"
        :existingOrder="existingOrder"
      />
      <div class="c-membership" v-if="showMembershipFee">
        <div class="name">Membership</div>
        <div class="amount">{{ toPriceString(membershipFee) }}</div>
      </div>
      <div class="c-membership" v-if="_order?.shipment?.courier">
        <div class="label">Shipping Fee</div>
        <div class="amount">
          {{
            shippingFee != null && shippingFee != undefined
              ? toPriceString(shippingFee)
              : '-'
          }}
        </div>
      </div>
    </CHContainer>
    <div class="c-cart-footer">
      <CHContainer
        :class="[
          'summary font-weight-semibold text-body-2 py-0',
          { 'px-0': props.existingOrder },
        ]"
      >
        <div class="label">Subtotal</div>
        <div class="amount">{{ toPriceString(subtotal) }}</div>
      </CHContainer>
      <v-divider :class="['divider', { 'mx-0': props.existingOrder }]" />
      <CHContainer
        :class="[
          'summary font-weight-semibold text-body-2 py-0',
          { 'px-0': props.existingOrder },
        ]"
      >
        <div class="label">Discount</div>
        <div class="amount">- {{ toPriceString(discount) }}</div>
      </CHContainer>
      <CHContainer
        :class="[
          'summary font-weight-semibold text-body-2 py-0',
          { 'px-0': props.existingOrder },
        ]"
        v-if="props.existingOrder"
      >
        <div>
          <div class="label">Refund</div>
          <div v-if="refundRemark" class="caption">({{ refundRemark }})</div>
        </div>
        <div class="amount">- {{ toPriceString(refundAmount ?? 0) }}</div>
      </CHContainer>
      <CHContainer
        :class="[
          'total py-0',
          { 'to-column': expand, 'px-0': props.existingOrder },
        ]"
      >
        <div class="label">Total</div>
        <div class="amount">RM {{ total?.toFixed(2) }}</div>
      </CHContainer>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { OrderDTO } from '@stealzone/shared';

const props = defineProps({
  order: { type: Object as PropType<OrderDTO>, default: {} },
  oldOrder: { type: Object as PropType<OrderDTO>, default: {} },
  existingOrder: Boolean,
});
const { mobile } = useMediaQuery();
const expand = defineModel('expand');

const { order } = usePOS();
const __order = computed(() => props.order ?? order.value);
const {
  orderItemFormProcessed,
  membershipFee,
  shippingFee,
  subtotal,
  discount,
  total,
  refundRemark,
  refundAmount,
} = usePOSCart(__order);

const showOldOrder = ref(false);

const _order = computed(() =>
  showOldOrder.value ? props.oldOrder : order.value
);
const showMembershipFee = computed(() =>
  order.value?.id
    ? order.value?.payment?.membershipFee > 0
    : order.value?.customer?.isNewMember
);
</script>

<style lang="scss">
$padding-x: 30px;

.c-cart {
  display: flex;
  flex-direction: column;
  background-color: white;
  border-radius: 25px;
  width: 100%;
  overflow: hidden;
  padding-bottom: 12px;
  flex: 1;

  @media screen and (min-width: $xs) {
    padding-bottom: 14px;
  }

  @media screen and (min-width: $md) {
    padding-bottom: 16px;
  }

  @media screen and (min-width: $lg) {
    padding-bottom: 18px;
  }

  @media screen and (min-width: $xl) {
    padding-bottom: 20px;
  }

  .tag {
    height: fit-content;
    border-radius: 150px;
    font-size: 10px;
    padding: 2px 8px;
    color: $warning-dark-color;
    background-color: $warning-color;
  }

  .c-cart-body {
    display: flex;
    flex-direction: column;
    gap: 30px;
    height: 100%;
    overflow: auto;
    margin-bottom: 30px;

    .service,
    .c-membership {
      display: flex;
      justify-content: space-between;
      gap: 10px;

      .quantity,
      .amount {
        text-align: right;
      }
    }

    .c-membership {
      * {
        @extend .subtitle-2;
      }
    }
  }

  .c-cart-footer {
    display: flex;
    flex-direction: column;
    padding-top: 5px;

    .summary {
      display: flex;
      justify-content: space-between;
    }

    .to-column {
      flex-direction: column;
      align-items: flex-end;
      @extend .subtitle-2;
    }

    .divider {
      margin: 6px 16px;
      opacity: 1;
      border-width: 1px;
    }

    .amount {
      white-space: nowrap;
    }

    .total {
      @extend .title-2;
      display: flex;
      justify-content: space-between;
      margin-top: 24px;
      white-space: nowrap;
    }
  }
}

.without-border-radius {
  border-radius: 0;
}
</style>
