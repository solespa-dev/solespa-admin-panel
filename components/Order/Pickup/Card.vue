<template>
  <CHCard>
    <CHForm :ch-key="pKey" h-fit-content>
      <v-col cols="12">
        <div
          class="d-flex flex-column flex-md-row align-center align-md-start gap-12"
        >
          <div
            class="d-flex flex-column align-center gap-8 mb-4"
            v-if="!props.code"
          >
            <div class="text-body-1 font-weight-semibold">
              Please scan the QR Code
            </div>
            <CoreQRScanner
              @detect="handleDetect"
              :height="smAndDown ? 240 : 320"
              :width="smAndDown ? 240 : 320"
              v-model:paused="paused"
            />
          </div>
          <div :class="['d-flex flex-column align-center gap-12 w-100']">
            <h3
              class="d-flex justify-center justify-md-start w-100 font-weight-semibold"
            >
              Order #{{ order?.no }}
            </h3>

            <CustomerCard
              v-if="order?.customer"
              :customer="order?.customer"
              class="w-100"
            />
            <div class="d-flex w-100 align-center gap-8">
              <div
                class="text-body-1 font-weight-semibold mt-2 mb-1"
                style="white-space: nowrap"
              >
                Order Item
              </div>
              <v-divider
                class="w-100"
                style="height: 10px; border-color: black; opacity: 1"
              />
            </div>
            <div class="w-100 d-flex flex-column gap-10">
              <div v-for="item in order?.orderItem ?? []">
                <div class="d-flex gap-8 overflow-hidden w-100 mb-3">
                  <v-icon
                    :color="item.pickedUpAt ? 'success' : 'grey'"
                    size="18"
                    class="mt-1 mr-2"
                  >
                    mdi-{{
                      item.pickedUpAt ? 'check-circle-outline' : 'clock-outline'
                    }}
                  </v-icon>
                  <div class="d-flex flex-column flex-1 overflow-hidden">
                    <div
                      class="d-flex gap-8 align-center justify-space-between w-100"
                    >
                      <div class="d-flex gap-8 align-center">
                        <div class="title-3">
                          #{{ item.no }} - {{ item?.itemCategory?.name }}
                        </div>
                        <v-icon
                          color="yellow-darken-2"
                          size="16"
                          v-if="item?.isExpress"
                        >
                          mdi-flash
                        </v-icon>
                      </div>
                      <CoreChip
                        :type="orderItemConvertor(item?.status).type"
                        small
                      >
                        {{ orderItemConvertor(item?.status).value }}
                      </CoreChip>
                    </div>
                    <div
                      v-for="so in item?.serviceOption ?? []"
                      class="mt-1 d-flex gap-10 flex-wrap align-center"
                    >
                      <div class="body-2">{{ so?.service?.name }}</div>
                      <div class="body-2" v-if="so?.service?.enableOption">
                        - {{ so?.name }}
                      </div>
                    </div>
                    <div class="text-caption rack-text mt-2">
                      {{
                        item?.rackRow
                          ? `${item?.rackRow?.rack?.name ?? ''} ${item?.rackRow?.name ?? ''}`
                          : 'Off Rack'
                      }}
                    </div>
                  </div>
                </div>

                <OrderDetailItemRemark
                  class="action-bar mb-4"
                  :orderItemId="item?.id"
                  :orderId="order?.id"
                  default-keep
                />

                <div class="d-flex overflow-x-auto gap-10">
                  <div
                    v-for="image in item?.imageBeforeKeys"
                    style="min-width: 80px"
                    class="rounded-lg overflow-hidden"
                    :key="image"
                  >
                    <CoreImage :image :images="item?.imageBeforeKeys" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </v-col>
      <template #footer-append>
        <CHButton @click="handleReset" v-if="!props.code" color="primary">
          Retry
        </CHButton>
      </template>
    </CHForm>
  </CHCard>
</template>
<script lang="ts" setup>
const props = defineProps({ code: String });

const paused = ref(false);
const order = ref();

const { smAndDown } = useMediaQuery();
const { orderItemConvertor } = useStatus();

const pKey = 'order-pickup';
const {} = useForm({
  key: pKey,
  url: pKey,
  appearance: {
    header: { title: 'Pickup Order', noTitlePrefix: true },
    footer: { button: { save: false, reset: false } },
  },
});

const snackbar = useSnackbar();
const handleDetect = async (x: any) => {
  await usePatchFetch(`/order/pickup/${x}`, {
    onSuccess: x => {
      order.value = x;
      const pickedUpQuantity = _countBy(
        (order.value?.orderItem as { pickedUpAt: Date }[]) ?? [],
        x => x.pickedUpAt != null && x.pickedUpAt != undefined
      );

      const message = `${pickedUpQuantity.true ?? 0} item${pickedUpQuantity.true > 1 ? 's' : ''} have been picked up`;
      if (_isNumber(pickedUpQuantity.true)) snackbar.success(message);
      else snackbar.warning(message);
    },
  });
};
const handleReset = () => {
  paused.value = false;
  order.value = null;
};

const route = useRoute();

onMounted(() => {
  if (props.code || route.query.code)
    handleDetect(props.code ?? route.query.code);
});
</script>
<style lang="scss" scoped>
.rack-text {
  position: relative;
  padding-left: 8px;
  margin-top: 2px;
  &::after {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    width: 3px;
    height: 100%;
    background-color: $primary-color;
  }
}
</style>
