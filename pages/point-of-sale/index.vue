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
      />
      <POSService
        v-if="!showMobileCart && index === 0"
        :orderItem="order.orderItem"
        :historyDate
        @backward="handleBackward"
        @forward="handleForward"
        :disabledForward="historyIndex === 0"
        :disabledBackward="historyIndex === historyKeys.length - 1"
      />
      <POSPerson
        :isMobile="isMobile"
        v-else-if="!showMobileCart && index === 1"
        :order="order"
        :form="order"
        @back="index = 0"
        @customer="index = 11"
      />
      <POSCustomer
        :isMobile="isMobile"
        v-else-if="!showMobileCart && index === 11"
        @back="index = 1"
        @done="handleSaveCustomer"
        :item="order.customer"
      />
      <POSShippingAddress
        :isMobile="isMobile"
        v-else-if="!showMobileCart && index === 12"
        @back="index = 1"
        v-model:address="order.shipment.address"
      />
      <POSPaymentMethod
        :isMobile="isMobile"
        v-else-if="!showMobileCart && index === 2"
        :form="order"
        @back="index = 1"
        :paymentReceived="paymentReceived"
      />
      <POSComplete
        :isMobile="isMobile"
        v-else-if="!showMobileCart && index === 3"
        :pending="checkoutOrderPending"
        :receiptSent="receiptSent"
        :orderDetail="orderReceivedDetail"
      />
      <!-- this is a special tag, you can check the payment page if u remove this -->
      <div></div>
      <POSPaymentDetail
        :order="order"
        :purchaseMethod="order.payment?.paymentMethod?.method"
        v-model:paymentReceived="paymentReceived"
        v-if="index === 2 && !showMobileCart"
      />
      <div v-if="index === 2 || isMobile">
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
              v-if="index === 2"
              :disabled="disabled"
              :button="continueButtonText"
              button-style="height: 54px; border-radius: 150px; width: 100%"
              title="Confirm Checkout"
              @confirm.once="handleSubmit"
            >
            </CHButtonConfirm>
            <CHButton
              class="w-100"
              v-else-if="index === 3 && !checkoutOrderPending"
              @click="handleBack"
              style="height: 54px; border-radius: 150px"
            >
              New Order
            </CHButton>
            <CHButton
              class="w-100"
              v-else-if="index === 3"
              @click="handleSubmit"
              style="height: 54px; border-radius: 150px"
              :disabled="!orderError"
            >
              Checkout Again
            </CHButton>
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
        <POSCart :order="order" v-model:expand="expandBody" />
      </CHCard>
      <CHButtonConfirm
        v-if="index === 2"
        :disabled="disabled"
        :button="continueButtonText"
        button-style="height: 60px; border-radius: 150px"
        title="Confirm Checkout"
        @confirm="handleSubmit"
      >
        <div class="text-justify">
          Are you sure you want to checkout this order?
          <b>This action cannot be undone</b>.
        </div>
      </CHButtonConfirm>
      <CHButton
        v-else-if="index === 3 && !checkoutOrderPending"
        @click="handleBack"
        style="height: 60px; border-radius: 150px"
      >
        New Order
      </CHButton>
      <CHButton
        v-else-if="index === 3"
        @click="handleSubmit"
        style="height: 60px; border-radius: 150px"
        :disabled="!orderError"
      >
        Checkout Again
      </CHButton>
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
import type { CustomerDTO, OrderItemDTO, OrderDTO } from '@stealzone/shared';
import { nanoid } from 'nanoid';
const { width } = useMediaQuery();
const stack = useStackState();
const isMobile = computed(() => width.value < 756);

useHead({ title: 'POS' });
const expandBody = ref(false);
const showMobileCart = ref(false);

const { pKey } = usePage({ key: 'point-of-sale' });

const branch = useBranchConfig();

const dayjs = useDayjs();

const { order, reset } = usePOS(true);
const { total } = usePOSCart(order);

const newId = () => `${dayjs().valueOf()}-${nanoid()}`;
const index = ref(0);
const checkoutOrderPending = ref(true);
const orderError = ref(false);
const receiptSent = ref(false);
const orderReceivedDetail = ref({});

const paymentReceived = ref(false);

const db = useDB();

const startRecord = ref(false);
const historyKeys = ref<string[]>([
  order.value?.historyKey,
  ...(await db.POSHistory.findAllKeys()),
]);

const historyIndex = ref(0);
const history = ref();
const currentOrderHistory = ref();

const historyDate = computed(() => {
  if (historyIndex.value == 0) return 'Current Order';
  return dayjs(history.value?.createdAt).format('YYYY-MM-DD HH:mm:ss');
});

const recordHistory = async () => {
  const value = _omit(
    {
      ...JSON.parse(JSON.stringify(order.value)),
      id: order.value?.historyKey,
    },
    ['historyKey']
  );
  if (historyIndex.value == 0) currentOrderHistory.value = value;

  if (startRecord.value) await db.POSHistory.upsert(value);
};

watch(
  () => order,
  async x => await recordHistory(),
  { deep: true, immediate: false }
);

watch(
  () => order.value?.customer,
  x => (order.value.shipment.address = x?.person?.address?.shortAddress)
);

const snackbar = useSnackbar();
useSSESubscribe(({ data }) => {
  const _data = JSON.parse(data);
  if (
    _has(_data, 'orderNo') &&
    _data.orderNo == orderReceivedDetail.value?.orderNo
  ) {
    receiptSent.value = true;
    snackbar.success('Receipt sent!');
  }
});

const continueButtonText = computed(() => {
  if (index.value === 0) return 'Next';
  if (index.value === 1) return 'Confirm Order';
  if (index.value === 2) return 'Checkout';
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
  startRecord.value = true;
  recordHistory();
  if (index.value < 2) return index.value++;
};

const handleBack = () => {
  reset();
  if (historyIndex.value > 0) historyKeys.value.shift();
  historyKeys.value.unshift(order.value.historyKey);
  historyIndex.value = 0;
  startRecord.value = false;
  index.value = 0;
  checkoutOrderPending.value = true;
  receiptSent.value = false;
  orderReceivedDetail.value = {};
  paymentReceived.value = false;
};

const handleSaveCustomer = (customer: CustomerDTO) => {
  index.value = 1;
  order.value.customer = customer;
};

const loading = ref(false);
const startLoading = () => {
  loading.value = true;
  setTimeout(() => (loading.value = false), 20000);
};
const handleSubmit = async () => {
  if (loading.value) return;
  startLoading();

  if (
    order.value.shipment?.courier?.id != null &&
    _isEmpty(order.value.shipment?.address)
  ) {
    snackbar.error('Address required');
    loading.value = false;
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
  if (index.value < 3) {
    index.value++;
    stack.pop();
  }

  await usePostFetch(`/order/${order.value?.key ?? ''}`, {
    body: payload,
    onSuccess: x => {
      orderReceivedDetail.value = x;
      checkoutOrderPending.value = false;
    },
    onError: () => {
      orderError.value = true;
    },
  });

  loading.value = false;
};

const handleRestoreOrder = async () => {
  let storageV =
    (await db.POSHistory.findOne(historyKeys.value[historyIndex.value])) ??
    currentOrderHistory?.value;

  storageV = _omit({ ...storageV, historyKey: storageV.id }, ['id']);
  history.value = storageV;
  order.value = {
    branch,
    ...(_isObject(storageV) ? storageV : {}),
  } as unknown as OrderDTO;
};

const handleBackward = () => {
  if (historyIndex.value < historyKeys.value.length - 1) historyIndex.value++;
  handleRestoreOrder();
};
const handleForward = () => {
  if (historyIndex.value > 0) historyIndex.value--;
  handleRestoreOrder();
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
  overflow: hidden;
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
