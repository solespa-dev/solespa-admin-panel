<template>
  <CorePageCommonCard class="h-100" title="Point of Sale">
    <div class="d-flex justify-center align-center flex-column h-100">
      <v-fade-transition group hide-on-leave>
        <div
          class="d-flex justify-center align-center mb-2"
          style="width: 120px; height: 120px"
          v-if="props.pending"
        >
          <v-progress-circular
            :size="95"
            :width="10"
            color="primary"
            indeterminate
          />
        </div>
        <v-icon v-else class="mb-2" color="primary" size="120px"
          >mdi-check-circle-outline</v-icon
        >
      </v-fade-transition>

      <div class="title-1 mb-2">
        Order #{{ props.orderDetail?.orderNo }}
        {{ props.pending ? 'Pending' : 'Received' }}
      </div>
      <div class="d-flex gap-8 subtitle-2 mb-1">
        <div style="width: 100px">Receipt:</div>
        <div
          :class="{
            'success-text': props.receiptSent,
            'grey-text': !props.receiptSent,
          }"
          style="width: 100px"
        >
          {{ props.receiptSent ? 'Sent' : ' Pending' }}
        </div>
      </div>
      <div class="d-flex gap-8 subtitle-2 mb-1">
        <div style="width: 100px">Order Time:</div>
        <div style="width: 100px">{{ props.orderDetail?.orderAt }}</div>
      </div>
      <div class="d-flex gap-8 subtitle-2 mb-6">
        <!-- <div style="width: 100px">Estimated Due Date:</div> -->
        <!-- <div style="width: 100px">{{ props.orderDetail }}</div> -->
      </div>
      <div class="d-flex flex-column gap-12">
        <!-- <CHButton disabled>Resend Receipt</CHButton> -->
        <!-- {{ props?.orderDetail }} -->
        <!-- {{
          JSON.stringify(
            props?.orderDetail?.orderItemPriceDetail?.map((x) => ({
              orderno: `#${props?.orderDetail?.orderNo}`,
              itemno: x.no,
              service: x.serviceOption?.map((y) => y.service).join(", "),
              date: props?.orderDetail?.orderAt?.split(" ")[0],
            }))
          )
        }} -->
        <CHButton @click="handlePrint" :disabled="disabledPrint">
          Print Label
        </CHButton>
      </div>
    </div>
  </CorePageCommonCard>
</template>

<style lang="scss" scoped>
.success-text {
  color: $success-dark-color;
}
.grey-text {
  color: $grey-dark-color;
}
</style>
<script lang="ts" setup>
const props = defineProps({
  pending: Boolean,
  orderDetail: Object,
  receiptSent: Boolean,
});

const disabledPrint = computed(
  () => window?.flutter_inappwebview?.callHandler == undefined
);

const handlePrint = () => {
  window?.flutter_inappwebview
    ?.callHandler(
      'printlabel',
      JSON.stringify(
        props?.orderDetail?.orderItemPriceDetail.map(x => ({
          orderno: `#${props?.orderDetail?.orderNo}`,
          itemno: x.no,
          ...Object.fromEntries(
            x.serviceOption?.map((y, i) => [
              `service${i + 1}`,
              `${y.service}${y.name?.trim() == '' || !y.enableOption ? '' : `(${y.name})`}`,
            ])
          ),
          date: props?.orderDetail?.orderAt?.split(' ')[0],
        }))
      )
    )
    .then(result => {
      // console.log(result);
      // alert(result);
    });
};
</script>
