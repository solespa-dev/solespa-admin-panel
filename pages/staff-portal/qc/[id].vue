<template>
  <div class="c-qc-page">
    <div class="c-header">
      <CHContainer
        class="d-flex justify-space-between w-100 align-center pl-2 mb-4 py-0"
      >
        <div class="d-flex align-center gap-10">
          <v-btn
            icon="mdi-chevron-left"
            size="32"
            flat
            color="primary"
            @click="$router.replace(`/staff-portal/qc`)"
          >
            <v-icon size="24">mdi-chevron-left</v-icon>
          </v-btn>
          <div class="title-2 header-text">{{ title }}</div>
          <v-icon v-if="data?.isExpress" color="warning" size="18">
            mdi-flash
          </v-icon>
        </div>
        <!-- <CoreChip :type="orderItemStatus.type">
          {{ orderItemStatus.value }}
        </CoreChip> -->
        <CHDialog v-model="openRackManager">
          <template #activator="{ props: activator }">
            <v-btn v-bind="activator" icon flat color="primary" variant="text">
              <Icon
                name="material-symbols:shelves-outline-rounded"
                class="text-white"
                size="24"
              ></Icon>
            </v-btn>
          </template>
          <StaffPortalRackManager :orderItem="data " />
        </CHDialog>
      </CHContainer>
      <CHContainer
        class="d-flex gap-10 justify-start w-100 mb-2 py-0"
        style="overflow-x: auto"
      >
        <div
          v-for="oi in _orderBy(data?.order?.orderItem, x => x.no)"
          :class="[
            'c-order-item-chip subtitle-2',
            {
              'c-order-item-chip-selected':
                oi.id == _toNumber(route?.params?.id),
            },
          ]"
          v-ripple="oi.id != _toNumber(route?.params?.id)"
          @click="
            oi.id != _toNumber(route?.params?.id)
              ? router.push(`/staff-portal/qc/${oi.id}`)
              : undefined
          "
        >
          {{ oi.no }}
        </div>
      </CHContainer>
      <CHContainer class="d-flex justify-space-between w-100 py-0">
        <OrderDetailItemRemark
          class="action-bar w-100 mt-1"
          :orderItemId="data?.id"
          :orderId="data?.order?.id"
          default-keep
          white
        />
      </CHContainer>
    </div>
    <CHContainer class="py-0 overflow-hidden" style="flex: 1" width-free>
      <div class="c-service">
        <div class="service">
          <CHContainer
            v-for="opt in serviceOption"
            :class="[
              'd-flex align-center gap-5 w-100 c-service-item py-2',
              { 'pl-1': canQC },
            ]"
            style="overflow: hidden"
            v-ripple="opt.latestStaffTask?.completedAt && isQCMaster"
          >
            <div v-if="canQC">
              <v-checkbox-btn
                v-model="selected"
                :value="opt?.latestStaffTask?.id!"
                :disabled="opt.latestStaffTask?.completedAt == null"
              />
            </div>
            <StaffTaskCardService
              @click="
                opt.latestStaffTask?.completedAt == null || !isQCMaster
                  ? undefined
                  : handleToggle(opt?.latestStaffTask?.id!)
              "
              class="service-item"
              :serviceOption="opt"
              :orderItem="data"
              :minWidth="320"
              :forQc="opt?.latestStaffTask?.completedAt != undefined"
              :model-value="
                selected.includes(opt?.latestStaffTask?.id!)
                  ? opt?.latestStaffTask?.id
                  : undefined
              "
            />
          </CHContainer>
        </div>
      </div>
    </CHContainer>

    <div>
      <CHContainer class="d-flex overflow-x-auto gap-10 pb-0" width-free>
        <div
          v-for="image in data?.imageBeforeKeys"
          style="min-width: 120px"
          class="rounded-lg overflow-hidden"
          :key="image"
        >
          <CoreImage :image :images="data?.imageBeforeKeys" />
        </div>
      </CHContainer>
    </div>
    <CHContainer class="mt-4 py-0" v-if="canQC" width-free>
      <OrderDetailBaseActionBar
        label="Quality Check"
        style="background-color: white"
      >
        <v-menu color="error" width="280px">
          <template #activator="{ props: activator }">
            <CHButton
              icon
              color="error"
              v-bind="activator"
              :disabled="_isEmpty(selected)"
              :loading
            >
              <Icon
                name="material-symbols:close-small-rounded"
                size="28"
              ></Icon>
            </CHButton>
          </template>
          <CHCard :min-height="120" :min-width="100" title-align="center">
            <CHContainer>
              <h3 class="font-weight-semibold mb-4">Type of Reject</h3>
              <CHButton
                @click.once="handleReject"
                class="w-100 mb-3"
                size="48"
                text="Reject Whole Process"
                icon="mdi-close"
                color="error"
                :loading
              />
              <CHButton
                @click.once="handleRejectTouchUp"
                class="w-100 mb-2"
                size="48"
                text="Reject Touch Up"
                icon="mdi-close"
                color="error"
                variant="outlined"
                :loading
              />
            </CHContainer>
          </CHCard>
        </v-menu>
        <CHButton @click="handleApprove" icon :loading>
          <Icon name="material-symbols:check-small-rounded" size="28"></Icon>
        </CHButton>
      </OrderDetailBaseActionBar>
    </CHContainer>
  </div>
</template>

<script lang="ts" setup>
import type { OrderItemDTO } from '@stealzone/shared';

useHead({ title: 'Staff Portal - QC' });
definePageMeta({ layout: 'staff-portal' });

const route = useRoute();
const user = useUser();
const isQCMaster = computed(() => user.value?.role.isQCMaster);

const selected = ref<number[]>([]);
const loading = ref(false);

const reg = useRefreshState('order-item/ready-to-qc');
const { data, refresh } = await useCachedGetFetch<OrderItemDTO>(
  `/order-item/one/${route.params?.id}`,
  { watch: [reg.state] }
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
  );
});

const { orderItemConvertor } = useStatus();

const title = computed(() => {
  const order = data.value?.order;
  return `#${order?.no} - ${data.value?.no} ${data.value?.itemCategory?.name}`;
});
const orderItemStatus = computed(() => orderItemConvertor(data.value?.status));
const canQC = computed(
  () =>
    data.value?.approvedAt == null &&
    isQCMaster &&
    orderItemStatus.value.value == 'Pending QC'
);

const handleToggle = v => {
  if (selected.value.includes(v))
    selected.value = selected.value.filter(x => x != v);
  else selected.value.push(v);
};

const snakbar = useSnackbar();

const handleRejectTouchUp = async () => {
  loading.value = true;
  await usePatchFetch(`/order-item/reject-touchup/${data.value?.id}`, {
    body: { selected: selected.value },

    onSuccess: () => {
      selected.value = [];
      snakbar.success('Touch Up Rejected');
      router.back();
    },
  });
  loading.value = false;
};

const handleReject = async () => {
  loading.value = true;
  await usePatchFetch(`/order-item/reject/${data.value?.id}`, {
    body: { selected: selected.value },
    onSuccess: () => {
      selected.value = [];
      snakbar.success('Whole Process Rejected');
      openRackManager.value = true;
      // router.back();
    },
  });
  loading.value = false;
};

const router = useRouter();

const handleApprove = async () => {
  loading.value = true;
  await usePatchFetch(`/order-item/approve/${data.value?.id}`, {
    onSuccess: () => {
      data.value.approvedAt = new Date().toISOString();
      openRackManager.value = true;
    },
  });
  loading.value = false;
};

const openRackManager = ref(false);
</script>

<style lang="scss" scoped>
.c-qc-page {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  .c-header {
    min-height: 120px;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 20px 0 10px;
    overflow: hidden;
    .header-text {
      color: white !important;
    }
    .c-order-item-chip {
      padding: 2px 20px;
      border-radius: 150px;
      color: $primary-light-color;
      border: 1px solid $primary-light-color;
    }
    .c-order-item-chip-selected {
      color: $primary-color;
      background-color: $primary-light-color;
    }
  }

  .c-service {
    width: 100%;
    border-bottom: 1px solid $grey-color;
    height: 100%;
    overflow-y: auto;
    background: white;
    border-radius: $primary-border-radius;

    .service {
      display: flex;
      flex-direction: column;
      width: 100%;
      height: fit-content;
      padding: 5px 0;
      .c-service-item {
        &:first-child {
          margin-top: 5px;
        }
        &:last-child {
          margin-bottom: 5px;
          border-bottom: 0;
        }
        .service-item {
          // border-bottom-left-radius: 0;
          // border-bottom-right-radius: 0;
          min-width: unset !important;
          width: 100%;
          // padding: 0;
        }
      }
    }
  }
  .c-image-upload {
    width: 100%;
    overflow-x: auto;
    min-height: 160px;
    background: white;
    border-radius: $primary-border-radius;
    .image-upload {
      padding: 15px 20px;
      width: fit-content;
    }
  }
}
</style>
