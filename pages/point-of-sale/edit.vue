<template>
  <div class="d-flex h-100">
    <div
      :class="[
        'd-flex flex-column overflow-hidden h-100 flex-1',
        { 'pr-4': !isMobile },
      ]"
    >
      <POSCart
        v-if="isMobile && showMobileCart"
        :order="order"
        v-model:expand="expandBody"
        :oldOrder="order"
      />
      <POSService v-if="index === 0" :orderItem="order.orderItem" />
      <POSPerson
        :isMobile="isMobile"
        v-else-if="index === 1"
        :order="order"
        :form="order"
        @back="index = 0"
        @customer="index = 11"
      />
      <POSCustomer
        :isMobile="isMobile"
        v-else-if="index === 11"
        @back="index = 1"
        @done="handleSaveCustomer"
        :item="order.customer"
      />
      <POSShippingAddress
        :isMobile="isMobile"
        v-else-if="index === 12"
        @back="index = 1"
        v-model:address="order.shipment.address"
      />
      <!-- <POSShipment
        class="mt-2"
        v-if="![12, 11, 2, 3].includes(index)"
        v-model:courier="order.shipment.courier"
        v-model:address="order.shipment.address"
        @changeAddress="index = 12"
        :order
      /> -->
      <!-- <POSPaymentDetail
        :order="order"
        :purchaseMethod="order.payment?.paymentMethod?.method"
        v-model:paymentReceived="paymentReceived"
        v-if="index === 2 && !showMobileCart"
      /> -->
      <CHCard class="mt-2" v-if="!showMobileCart && isMobile">
        <POSShipment
          class="mt-2"
          v-if="!showMobileCart && ![12, 11, 3].includes(index)"
          v-model:courier="order.shipment.courier"
          v-model:address="order.shipment.address"
          @changeAddress="index = 12"
          :order
        />
        <CHContainer class="d-flex justify-space-between py-4 px-5">
          <div class="title-3">Total</div>
          <div class="title-3">{{ toPriceString(total) }}</div>
        </CHContainer>
      </CHCard>
      <div v-if="isMobile" class="d-flex w-100 mt-3 gap-10">
        <CHButton
          style="height: 54px; border-radius: 150px"
          @click="showMobileCart = !showMobileCart"
        >
          <v-icon>mdi-cart-outline</v-icon>
        </CHButton>
        <div class="w-100">
          <CHButtonConfirm
            class="w-100"
            v-if="index === 1"
            :disabled="disabled"
            :button="continueButtonText"
            button-style="height: 54px; border-radius: 150px; width: 100%"
            title="Update Order"
            @confirm="handleSubmit"
            :loading="updateLoading"
          >
            <div class="text-justify">
              Are you sure you want to update this order?
              <b>This action cannot be undone</b>.
            </div>
          </CHButtonConfirm>
          <CHButton
            class="w-100"
            v-else
            :text="continueButtonText"
            @click="handleContinue"
            :disabled="disabled"
            style="height: 54px; border-radius: 150px"
          />
        </div>
      </div>
    </div>
    <div
      :class="['pos-sidebar', { 'expand-body': expandBody }]"
      v-if="![11, 12].includes(index) && !isMobile"
      style="width: 20vw; min-width: 280px"
    >
      <CHCard class="flex-1 d-flex flex-column">
        <POSShipment
          class="mt-2"
          v-if="!showMobileCart && ![12, 11, 3].includes(index)"
          v-model:courier="order.shipment.courier"
          v-model:address="order.shipment.address"
          @changeAddress="index = 12"
          :order
        />
        <POSCart :order="order" v-model:expand="expandBody" :oldOrder="order" />
      </CHCard>
      <CHButtonConfirm
        v-if="index === 1"
        :disabled="disabled"
        :button="continueButtonText"
        button-style="height: 54px; border-radius: 150px; width: 100%"
        title="Update Order"
        @confirm.once="handleSubmit"
        :loading="updateLoading"
      >
        <div class="text-justify">
          Are you sure you want to update this order?
          <b>This action cannot be undone</b>.
        </div>
      </CHButtonConfirm>
      <CHButton
        v-else
        :text="continueButtonText"
        @click="handleContinue"
        :disabled="disabled"
        style="height: 60px; border-radius: 150px"
      />
    </div>
  </div>
</template>
<script lang="ts" setup>
import type {
  CustomerDTO,
  OrderDTO,
  OrderItemDTO,
  PaymentDTO,
  ShipmentDTO,
} from '@stealzone/shared';

const { width } = useMediaQuery();
const isMobile = computed(() => width.value < 756);

useHead({ title: 'POS' });
const expandBody = ref(false);
const showMobileCart = ref(false);

const branch = useBranchConfig();
const { membershipPrice } = useSharedState();

const expressFeeReg = useRefreshState('configuration/express-price');
const { data: expressFees } = await useCachedGetFetch(
  'configuration/express-price',
  { watch: [expressFeeReg.state] }
);

const route = useRoute();

const { data: orderDefaultValue } = await useCachedGetFetch<OrderDTO>(
  `order/one/${route.query.id}`
);

if (orderDefaultValue.value)
  (orderDefaultValue.value as OrderDTO).orderItem = _orderBy(
    (orderDefaultValue.value as OrderDTO).orderItem,
    x => x.no?.split('/')[0]
  );

const { order, reset } = usePOS(true);
const { total } = usePOSCart(order);

const { pKey } = usePage({ key: 'point-of-sale-edit' });

watch(orderDefaultValue, x => {
  if (x) {
    order.value = {
      ...order.value,
      ...orderDefaultValue.value,
      orderItem: _orderBy(
        orderDefaultValue.value?.orderItem,
        x => x.no?.split('/')[0]
      ),
      payment: { ...orderDefaultValue.value?.payment, total: null },
      needToSendReceipt: false,
    } as unknown as OrderDTO;

    if (!order.value?.orderItem) order.value.orderItem = [];
    if (!order.value?.shipment) order.value.shipment = {} as ShipmentDTO;
    if (!order.value?.payment) order.value.payment = {} as PaymentDTO;
  }
});

const index = ref(0);
const checkoutOrderPending = ref(true);
const orderError = ref(false);
const receiptSent = ref(false);
const orderReceivedDetail = ref({});

const paymentReceived = ref(false);

const updateLoading = ref(false);

// useEventSource('receipt', ({ data }) => {
//   const _data = JSON.parse(data);
//   if (
//     _has(_data, 'orderNo') &&
//     _data.orderNo == orderReceivedDetail.value?.orderNo
//   )
//     receiptSent.value = true;
// });

const continueButtonText = computed(() => {
  if (index.value === 0) return 'Next';
  if (index.value === 1) return 'Update Order';
});

const disabled = computed(() => {
  if (index.value === 0)
    return order.value.orderItem
      .map((x: OrderItemDTO) => _isEmpty(x.serviceOption))
      .includes(true);
  if (index.value === 1)
    return _isEmpty(order.value.customer) || _isEmpty(order.value.staff);
  if (index.value === 2) {
    if (
      order.value.payment?.paymentMethod?.method != 'Cash' &&
      !paymentReceived.value
    )
      return true;
    if (
      order.value.payment?.paymentMethod?.method == 'Cash' &&
      !(order.value?.payment?.cashReceived >= total.value)
    )
      return true;
    return false;
  }
});

const handleContinue = async () => {
  if (index.value < 1) return index.value++;
};

const stack = useStackState();

const handleSaveCustomer = (customer: CustomerDTO) => {
  index.value = 1;
  order.value.customer = customer;
};

const snackbar = useSnackbar();
const router = useRouter();

const handleSubmit = async () => {
  if (updateLoading.value) return;
  updateLoading.value = true;

  if (
    order.value.shipment?.courier?.id != null &&
    _isEmpty(order.value.shipment?.address)
  ) {
    snackbar.error('Address required');
    updateLoading.value = false;
    return;
  }

  const form = toRaw(order.value);
  orderError.value = false;
  const payload = Object.assign(
    {},
    {
      ...form,
      customer: form.customer,
      staff: _pick(form?.staff, ['id']),
      promotionCode: form?.promotionCode
        ? _pick(form?.promotionCode, ['id'])
        : null,
      payment: {
        paymentMethod: _pick(form?.payment?.paymentMethod, ['id']),
        cashReceived: form?.payment?.cashReceived,
      },
      orderItem: form?.orderItem?.map(x => ({
        ...x,
        itemCategory: _pick(x?.itemCategory, ['id']),
        serviceOption: x.serviceOption?.map(y => ({ id: y.id })),
      })),
    }
  );
  if (index.value < 1) {
    index.value++;
    stack.pop();
  }


  await usePatchFetch(`/order/${route.query.id}`, {
    body: payload,
    onSuccess: x => {
      snackbar.success('Order Update Success');
      router.replace(`/order/${route.query.id}`);
    },
    onError: () => {
      orderError.value = true;
    },
  });
  updateLoading.value = false;
};

onBeforeUnmount(() => {
  reset();
});
</script>

<style lang="scss" scoped>
.pos-sidebar {
  height: 100%;
  display: flex;
  flex-direction: column;
  transition: min-width 0.3s;
  gap: 8px;
  @media screen and (min-width: $xs) {
    gap: 12px;
  }
  @media screen and (min-width: $md) {
    gap: 16px;
  }
  @media screen and (min-width: $lg) {
    gap: 20px;
  }
  @media screen and (min-width: $xl) {
    gap: 24px;
  }
}
.expand-body {
  min-width: 80px !important;
}
</style>
