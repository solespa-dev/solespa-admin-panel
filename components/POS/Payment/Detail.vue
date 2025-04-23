<template>
  <CHCard class="c-payment-detail h-100">
    <div class="payment-detail" v-if="purchaseMethod == 'Cash'">
      <div class="field">
        <div class="label">Balance</div>
        <div
          :class="[
            'amount',
            { 'success-text': balance >= 0, 'error-text': balance < 0 },
          ]"
        >
          <CHInputText
            class="w-100"
            v-model="balance"
            hide-details
            readonly
            density="comfortable"
            bg-color="#F5F5F5"
          />
        </div>
      </div>
      <div class="field">
        <div class="label">Cash Received</div>
        <v-form class="amount">
          <CHInputText
            class="w-100"
            v-model="order.payment.cashReceived"
            hide-details
            number
            density="comfortable"
          />
        </v-form>
        <div class="d-flex gap-12 justify-center mt-2 pt-1 flex-wrap">
          <div
            class="suggestion"
            v-for="sug in suggestions"
            v-ripple
            @click="order.payment.cashReceived = sug"
          >
            RM {{ sug }}
          </div>
        </div>
      </div>
    </div>
    <div class="payment-detail payment-gateway pt-8" v-else-if="purchaseMethod">
      <div
        class="d-flex justify-center position-relative"
        style="width: fit-content"
      >
        <v-img
          :src="`/pos/${paymentReceived ? 'complete' : 'pending'}.png`"
          :width="mobile ? '180px' : '240px'"
        />

        <v-menu location="right">
          <template v-slot:activator="{ props }">
            <div v-bind="props" class="c-validator">
              <Icon
                name="material-symbols:check-circle-rounded"
                class="text-success"
                size="20"
                v-if="isTerminalOk"
              />
              <Icon
                name="material-symbols:warning-rounded"
                class="text-error"
                size="20"
                v-else
              />
            </div>
          </template>
          <CHCard>
            <CHContainer>
              <div v-for="key in terminalParams" class="text-body-2 mb-1">
                {{ key }}
              </div>
            </CHContainer>
          </CHCard>
        </v-menu>
      </div>
      <h2 class="mt-4">
        Payment {{ paymentReceived ? 'Completed' : 'Pending' }}
      </h2>
      <div class="text-body-2 text-black" v-if="!paymentReceived">
        Please wait until payment is completed.
      </div>
      <div
        class="text-body-2 font-weight-semibold mt-2"
        v-if="!integratedWithTerminal"
      >
        Please connect with terminal.
      </div>
      <CHButton
        class="mt-3"
        v-else
        @click="handleProceedToTerminal"
        style="height: 60px; border-radius: 150px; width: 300px"
        :disabled="paymentReceived"
      >
        <v-icon size="28"> mdi-cash-register </v-icon>
      </CHButton>

      <DevOnly>
        <CHButton
          class="mt-3"
          @click="paymentReceived = true"
          v-if="!integratedWithTerminal"
        >
          Proceed(Dev)
        </CHButton>
      </DevOnly>
    </div>
    <div v-else class="h-100 d-flex justify-center align-center">
      <div class="title-2" style="color: grey">
        Please select a payment method
      </div>
    </div>
    <div class="d-flex justify-center">
      <CHInputSwitch label="Send Receipt" v-model="order.needToSendReceipt" />
    </div>
  </CHCard>
</template>

<script setup lang="ts">
const props = defineProps({ purchaseMethod: String });
const paymentReceived = defineModel('paymentReceived');

const { order } = usePOS();
const { total } = usePOSCart(order);

const { mobile } = useMediaQuery();
const branch = useBranchConfig();
const { data: transactionId } = await useCachedGetFetch(
  `/branch/transaction-id/${branch?.value?.id}`
);

const balance = computed(() =>
  order.value?.payment?.cashReceived !== null
    ? _toNumber(
        (
          _toNumber(order.value?.payment?.cashReceived ?? 0) -
          _toNumber(total.value)
        ).toFixed(2)
      )
    : _toNumber(total.value)
);

const suggestions = computed(() => {
  const arr = [total.value];
  const unit = [5, 10, 20, 50, 100];
  while (!_isEmpty(unit)) {
    arr.push(unit[0] * Math.ceil(total.value / unit[0]));
    unit.splice(0, 1);
  }
  return _uniq(arr);
});

const integratedWithTerminal = computed(
  () => window?.flutter_inappwebview?.callHandler
);

const terminal = useTerminalConfig();

const terminalParams = computed(() => {
  let handlerName = 'card';
  if (props.purchaseMethod == 'E-Wallet') handlerName = 'ewallet';
  if (props.purchaseMethod == 'Duitnow') handlerName = 'duitnow';

  const tId = _isNumber(_toNumber(transactionId.value))
    ? _toNumber(transactionId.value)
    : 0;

  console.log(terminal.value?.terminalIP);

  return {
    handlerName: handlerName,
    terminalIP: terminal.value?.terminalIP,
    terminalPort: terminal.value?.terminalPort,
    transactionId: tId,
    total: Math.round(total.value * 100),
  };
});

const isTerminalOk = computed(
  () =>
    terminalParams.value.terminalIP &&
    terminalParams.value.terminalPort &&
    terminalParams.value.transactionId &&
    _isNumber(terminalParams.value.total) &&
    terminalParams.value.handlerName
);

const handleProceedToTerminal = () => {
  let handlerName = 'card';
  if (props.purchaseMethod == 'E-Wallet') handlerName = 'ewallet';
  if (props.purchaseMethod == 'Duitnow') handlerName = 'duitnow';

  try {
    const tId = _isNumber(_toNumber(transactionId.value))
      ? _toNumber(transactionId.value)
      : 0;
    window?.flutter_inappwebview
      ?.callHandler(
        handlerName,
        terminal.value?.terminalIP,
        terminal.value?.terminalPort,
        tId,
        Math.round(total.value * 100)
      )
      .then(result => {
        paymentReceived.value = _isBoolean(result) ? result : result == 'true';
        order.value.payment.transactionId = tId;
      });
  } catch (e) {
    console.error(e);
  }
};
</script>

<style lang="scss">
.c-payment-detail {
  width: 100%;
  flex: 1;
  background-color: white;
  display: flex;
  flex-direction: column;
  padding-bottom: 20px;
  position: relative;
  overflow: auto;
  .payment-detail {
    width: 100%;
    height: 100%;
    padding: 24px 45px 6px;
    border-radius: 24px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 20px;
    flex: 1;
    .field {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      .label {
        @extend .title-2;
        text-align: center;
      }
      .suggestion {
        height: 36px;
        border: 1px solid $primary-color;
        color: $primary-color;
        padding: 0 20px;
        display: flex;
        align-items: center;
        border-radius: 150px;
        cursor: pointer;
        white-space: nowrap;
      }
      .amount {
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 150px;
        width: 360px;
        height: 60px;
        gap: 20px;
        input {
          text-align: center !important;
        }
      }
      .success-text {
        * {
          font-weight: bold;
          color: $success-dark-color !important;
        }
      }
      .error-text {
        * {
          font-weight: bold;
          color: $error-dark-color !important;
        }
      }
    }
  }
  .payment-gateway {
    color: $primary-color;
    gap: 0;
    .subtitle-2 {
      color: black;
      max-width: 200px;
      text-align: center;
    }
  }
}
.c-validator {
  position: absolute;
  top: -8px;
  right: 12px;
}
</style>
