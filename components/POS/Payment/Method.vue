<template>
  <CHCard class="c-payment-method d-flex flex-column">
    <CHContainer class="pb-0 pl-2" width-free>
      <v-btn
        flat
        @click="handleBack"
        variant="text"
        rounded="lg"
        class="text-black px-2"
      >
        <Icon size="24" name="material-symbols:chevron-left-rounded"></Icon>
        <div class="font-weight-semibold text-capitalize">
          Back To Customer Page
        </div>
      </v-btn>
    </CHContainer>
    <div>
      <CHContainer class="payment-method-header pb-2">
        Payment Method
      </CHContainer>
      <CHContainer class="payment-method-body py-0">
        <div
          v-for="pm in paymentMethod"
          :class="[
            'payment-method text-body-2 font-weight-semibold',
            {
              'payment-method-selected':
                order?.payment?.paymentMethod?.id === pm?.id,
            },
          ]"
          @click="handleSelect(pm)"
        >
          {{ pm.name }}
        </div>
      </CHContainer>
    </div>
  </CHCard>
</template>

<script setup lang="ts">
import type { PaymentMethodDTO } from '@stealzone/shared';

const props = defineProps({ form: Object, paymentReceived: Boolean });
const { data: paymentMethod } = await usePaymentMethodOptions();

const emits = defineEmits(['back']);

const { order } = usePOS();

const handleBack = () => {
  emits('back');
};

const handleSelect = (pm: PaymentMethodDTO) => {
  if (props.paymentReceived) return;
  order.value.payment.paymentMethod = pm;
};
</script>

<style lang="scss" scoped>
.c-payment-method {
  margin-bottom: 16px;
  padding-bottom: 24px;
  .payment-method-header {
    @extend .title-3;
  }
  .payment-method-body {
    display: flex;
    gap: 8px;
    overflow-x: auto;
    outline: none;
    @media screen and (min-width: $xs) {
      gap: 10px;
    }
    @media screen and (min-width: $md) {
      gap: 12px;
    }
    @media screen and (min-width: $lg) {
      gap: 14px;
    }
    @media screen and (min-width: $xl) {
      gap: 16px;
    }
    .payment-method {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      background-color: $grey-color;
      cursor: pointer;
      min-width: 160px;
      max-width: 160px;
      min-height: 60px;
      border-radius: 16px;
      text-align: center;
      padding: 6px 12px;
      @media screen and (min-width: $xs) {
        min-width: 160px;
        max-width: 160px;
        min-height: 70px;
        border-radius: 18px;
      }
      @media screen and (min-width: $md) {
        min-width: 160px;
        max-width: 160px;
        min-height: 80px;
        border-radius: 20px;
      }
      @media screen and (min-width: $lg) {
        min-width: 160px;
        max-width: 160px;
        min-height: 90px;
        border-radius: 22px;
      }
      @media screen and (min-width: $xl) {
        min-width: 180px;
        max-width: 180px;
        min-height: 100px;
        border-radius: 24px;
      }
    }
    .payment-method-selected {
      background-color: $primary-color;
      color: white;
    }
  }
}
</style>
