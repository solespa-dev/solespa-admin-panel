<template>
  <v-card rounded="xl">
    <v-card-title class="title px-0">
      <div class="d-flex justify-space-between flex-wrap gap-10 w-100">
        <div class="d-flex gap-12 pl-4 pl-sm-6 pl-md-10 w-100 align-center">
          <div class="status success"></div>
          <div
            class="d-flex justify-space-between w-100 flex-wrap align-center gap-5 my-2"
          >
            <div class="title-3 no-line-height">{{ title }}</div>
            <div class="success-status-text title-3">Collected</div>
          </div>
        </div>
      </div>

      <div
        class="d-flex align-center gap-12 pr-3 pr-md-4"
        style="justify-self: end"
      >
        <v-btn size="28" icon @click="stack.pop" color="error">
          <v-icon size="20">mdi-close</v-icon>
        </v-btn>
      </div>
    </v-card-title>
    <v-card-text class="c-dialog-body pt-0 px-0 pb-6">
      <!-- <OrderDetailBaseInfo class="px-10" label="Express" justify="start">
        {{ orderItem?.isExpress ? "Yes" : "No" }}
      </OrderDetailBaseInfo> -->
      <div class="px-4 px-sm-6 px-md-10 pb-2 w-100">
        <OrderDetailItemRemark
          class="action-bar w-100 mt-2"
          :orderItemId="orderItem?.id"
          :orderId="orderItem?.order?.id"
          default-keep
        />
      </div>
      <div class="dialog-body">
        <div class="c-left">
          <div class="c-service">
            <div class="service pl-4 pl-sm-6 pl-md-10 pr-5">
              <div
                v-for="opt in serviceOption"
                class="d-flex align-center gap-10"
              >
                <v-checkbox-btn
                  v-if="!smAndDown"
                  v-model="selected"
                  :value="opt?.latestStaffTask?.id ?? ''"
                />
                <StaffTaskCardService
                  style="max-width: 380px"
                  :orderItem
                  :serviceOption="opt"
                  v-model="selecetedStaffTaskId"
                  forQc
                >
                  <v-checkbox-btn
                    v-if="smAndDown"
                    v-model="selected"
                    :value="opt?.latestStaffTask?.id ?? ''"
                    density="compact"
                  />
                </StaffTaskCardService>
              </div>
            </div>
          </div>
        </div>
        <div
          :class="[
            'c-right pr-4 pr-sm-10',
            focusedServiceOption == null ? 'pl-4' : 'pl-5',
          ]"
        >
          <StaffTaskCardInfo
            :serviceOption="focusedServiceOption"
            :orderItem="orderItem"
            hide-action
          />
        </div>
      </div>

      <OrderDetailBaseActionBar
        class="mt-6 mx-4 mx-sm-6 mx-md-10"
        label="Return"
      >
        <CHButton
          color="error"
          :disabled="_isEmpty(selected)"
          @click.once="handleReturn"
        >
          Return
        </CHButton>
      </OrderDetailBaseActionBar>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import type { OrderItemDTO, ServiceOptionDTO } from '@stealzone/shared';

const props = defineProps({
  orderItem: Object as PropType<OrderItemDTO>,
});
const emits = defineEmits(['close']);

const { smAndDown } = useMediaQuery();
const reg = useRefreshState('order-item');

const stack = useStackState();

const selected = ref([]);

const { data, refresh } = useCachedGetFetch<OrderItemDTO>(
  () => `/order-item/one/${props.orderItem?.id}`,
  { watch: [reg.state, () => props.orderItem] }
);

const serviceOption = computed(() => {
  return _orderBy(
    (data.value?.serviceOption ?? []).map(x => ({
      ...x,
      latestStaffTask: _maxBy(
        data.value?.staffTask?.filter(y => y.serviceOption.id == x.id),
        y => y.version
      ),
    })),
    x => x.latestStaffTask?.estStartedAt
  ) as ServiceOptionDTO[];
});

const selecetedStaffTaskId = ref();

watch(serviceOption, x => {
  if (selecetedStaffTaskId.value == undefined)
    selecetedStaffTaskId.value = x[0]?.latestStaffTask?.id;
});

const focusedServiceOption = computed(() =>
  serviceOption.value.find(
    x => x.latestStaffTask?.id == selecetedStaffTaskId.value
  )
);

const title = computed(() => {
  const order = props.orderItem?.order;
  return `#${order?.no} - ${props.orderItem?.no} ${props.orderItem?.itemCategory?.name}`;
});

const handleReturn = async () => {
  await usePatchFetch(`/order-item/return/${props.orderItem?.id}`, {
    body: { selected: selected.value },
  });
  stack.pop();
};
</script>

<style lang="scss" scoped>
.c-dialog-body {
  max-height: 80vh;
  height: fit-content;
  overflow: auto;
  .dialog-body {
    overflow: hidden;
    height: fit-content;
    display: flex;
    flex-direction: column;
    @media screen and (min-width: $sm) {
      flex-direction: row;
    }
    .c-left {
      border-right: 1px solid $grey-color;
      overflow-y: auto;
      max-height: 730px;
      .c-service {
        width: 100%;
        overflow-y: auto;
        padding-bottom: 15px;
        margin-top: 10px;
        .service {
          display: flex;
          gap: 16px;
          width: fit-content;
          @media screen and (min-width: $sm) {
            flex-direction: column;
          }
        }
      }
    }
    .c-right {
      display: flex;
      flex: 1;
      flex-direction: column;
      margin-top: 20px;
      gap: 24px;
      overflow: hidden;
    }
  }
}

.title {
  display: flex;
  gap: 10px;
  min-height: 55px;
  font-weight: bold;
  div {
    align-self: center;
  }
  .status {
    width: 18px;
    height: 18px;
    border-radius: 150%;
  }
}
</style>
