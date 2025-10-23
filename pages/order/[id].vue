<template>
  <v-fade-transition>
    <div v-if="data" class="d-flex h-100">
      <div
        class="h-100 overflow-hidden d-flex flex-column"
        style="width: 25vw; min-width: 320px"
        v-if="!smAndDown"
      >
        <div
          class="c-order-detail overflow-hidden"
          v-if="!smAndDown || tabIndex == 0"
        >
          <OrderLeftSide
            :order="data"
            @refresh="handleRefresh"
            @copy-qr-code-link="handleCopyQrCodeLink"
          ></OrderLeftSide>
        </div>
        <OrderDetailSide
          v-else-if="smAndDown"
          :order="data"
          :staffOptions
          :defaultSelectedItem="defaultSelectedItem"
        />
        <div>
          <OrderDetailSideShipment
            class="mt-2"
            :order="data"
            v-if="data.shipment && smAndDown"
          />
        </div>
      </div>
      <div class="d-flex flex-column w-100 h-100 overflow-hidden">
        <OrderDetailSectionTab v-model="tabIndex" v-if="smAndDown" />
        <OrderLeftSide
          v-if="smAndDown && tabIndex == 0"
          :order="data"
          style="border-top-left-radius: unset !important"
          class="flex-1"
          @refresh="handleRefresh"
          @copy-qr-code-link="handleCopyQrCodeLink"
        />
        <OrderDetailSide
          v-else
          :style="[smAndDown ? 'border-top-left-radius: unset !important' : '']"
          :order="data"
          :staffOptions
          :defaultSelectedItem="defaultSelectedItem"
          class="flex-1"
        />
        <OrderDetailSideShipment
          class="mt-2"
          :order="data"
          v-if="data.shipment"
        />
      </div>
    </div>
    <!-- <CHPage :pKey v-if="data" hide-header left-page-width="25vw">
      <template #left-sub-page v-if="!smAndDown">
        <div class="h-100 overflow-hidden d-flex flex-column">
          <div
            class="c-order-detail overflow-hidden"
            v-if="!smAndDown || tabIndex == 0"
          >
            <OrderLeftSide
              :order="data"
              @refresh="handleRefresh"
              @copy-qr-code-link="handleCopyQrCodeLink"
            ></OrderLeftSide>
          </div>
          <OrderDetailSide
            v-else-if="smAndDown"
            :order="data"
            :staffOptions
            :defaultSelectedItem="defaultSelectedItem"
          />
          <div>
            <OrderDetailSideShipment
              class="mt-2"
              :order="data"
              v-if="data.shipment && smAndDown"
            />
          </div>
        </div>
      </template>
      <div class="d-flex flex-column w-100 h-100 overflow-hidden">
        <OrderDetailSectionTab v-model="tabIndex" v-if="smAndDown" />
        <OrderLeftSide
          v-if="smAndDown && tabIndex == 0"
          :order="data"
          style="border-top-left-radius: unset !important"
          class="flex-1"
          @refresh="handleRefresh"
          @copy-qr-code-link="handleCopyQrCodeLink"
        />
        <OrderDetailSide
          v-else
          :style="[smAndDown ? 'border-top-left-radius: unset !important' : '']"
          :order="data"
          :staffOptions
          :defaultSelectedItem="defaultSelectedItem"
          class="flex-1"
        />
        <OrderDetailSideShipment
          class="mt-2"
          :order="data"
          v-if="data.shipment"
        />
      </div>
    </CHPage> -->
  </v-fade-transition>
</template>
<style lang="scss">
.c-order-detail {
  height: 100%;
}
</style>
<script lang="ts" setup>
import type { OrderDTO } from '@stealzone/shared';

const { pKey } = usePage({ key: 'order' });

const { smAndDown } = useMediaQuery();

const route = useRoute();
const router = useRouter();

const branch = useBranchConfig();
const { data: staffOptions } = await useWorkingHourStaffOptions({
  filter: () => ({ branch: { id: branch.value?.id } }),
});

const tabIndex = ref(0);
const defaultSelectedItem = ref();
const whiteRefresh = ref(false);

// const dialogStates = useRegStates('dialog');
// const isDialogOpen = computed(() => !_isEmpty(dialogStates.activeQueue.value));

const reg = useRefreshState('order');
const snakbar = useSnackbar();
const { data, refresh } = useCachedGetFetch<OrderDTO>(
  `/order/one/${route.params.id}`,
  {
    watch: [reg.state],
    transform: order => {
      for (let i = 0; i < order.orderItem.length; i++) {
        for (let j = 0; j < order.orderItem[i].serviceOption.length; j++) {
          const id = order.orderItem[i].serviceOption[j].id;
          order.orderItem[i].serviceOption[j].latestStaffTask = _maxBy(
            order.orderItem[i].staffTask?.filter(x => x.serviceOption.id == id),
            y => y.version
          );
        }
        order.orderItem[i].serviceOption = _orderBy(
          order.orderItem[i].serviceOption,
          x => x.latestStaffTask?.estStartedAt
        );
      }
      order.orderItem = _orderBy(order.orderItem, x =>
        _toNumber(x.no?.split('/')[0])
      );

      return order;
    },
    onSuccess: () => {
      if (whiteRefresh.value) snakbar.success('Data Up-to-date');
      whiteRefresh.value = false;
    },
    onError: () => router.replace('/order'),
  }
);

const title = computed(() => `Order #${data.value?.no}`);
useHead({ title });

const handleRefresh = () => {
  whiteRefresh.value = true;
  refresh();
};

const handleCopyQrCodeLink = () => {
  navigator.clipboard.writeText(
    `https://solespa.co?key=${data.value?.encryptCode}&no=${data.value?.no}`
  );

  snakbar.success('Copied to Clipboard');
};

const snackbar = useSnackbar();
useSSESubscribe(({ data: d }) => {
  const _data = JSON.parse(d);
  if (_has(_data, 'orderNo') && _data.orderNo == data.value?.no)
    snackbar.success('Receipt sent!');
});

onBeforeMount(() => {
  defaultSelectedItem.value = route.hash?.replace('#', '');
});
</script>
