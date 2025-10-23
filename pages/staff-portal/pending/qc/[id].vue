<template>
  <div class="c-qc-page">
    <div class="c-header">
      <CHContainer
        class="d-flex justify-space-between w-100 align-center pl-2 mb-4 py-0"
        width-free
      >
        <div class="d-flex align-center gap-10">
          <v-btn
            icon="mdi-chevron-left"
            size="32"
            flat
            color="primary"
            @click="$router.back()"
          >
            <v-icon size="24">mdi-chevron-left</v-icon>
          </v-btn>
          <div class="title-2 header-text">{{ title }}</div>
          <v-icon v-if="data?.isExpress" color="warning" size="18"
            >mdi-flash</v-icon
          >
        </div>
        <CoreChip :type="orderItemStatus.type">{{
          orderItemStatus.value
        }}</CoreChip>
      </CHContainer>
      <CHContainer
        width-free
        class="d-flex gap-10 justify-start w-100 mb-2 py-0"
        style="overflow-x: auto"
      >
        <div
          v-for="oi in _orderBy(data?.order?.orderItem, x => x.no)"
          :class="[
            'c-order-item-chip subtitle-2',
            { 'c-order-item-chip-selected': oi.id == route?.params?.id },
          ]"
          v-ripple="oi.id != route?.params?.id"
          @click="
            oi.id != route?.params?.id
              ? router.push(`/staff-portal/pending/qc/${oi.id}`)
              : undefined
          "
        >
          {{ oi.no }}
        </div>
      </CHContainer>
      <CHContainer width-free class="d-flex justify-space-between w-100 py-0">
        <OrderDetailItemRemark
          class="action-bar w-100 mt-1"
          :orderItemId="data?.id"
          :orderId="data?.order?.id"
          default-keep
          white
        />
      </CHContainer>
    </div>
    <CHContainer
      width-free
      class="flex-1 overflow-hidden py-0"
      style="overflow: hidden"
    >
      <div class="c-service">
        <div class="service">
          <CHContainer
            v-for="opt in serviceOption"
            class="d-flex align-center gap-10 w-100 c-service-item"
            style="overflow: hidden"
          >
            <StaffTaskCardService
              @click="handleRedirect(opt)"
              class="service-item"
              :serviceOption="opt"
              :orderItem="data"
              white
              :minWidth="320"
              for-qc
              readonly
            />
          </CHContainer>
        </div>
      </div>
    </CHContainer>

    <div>
      <CHContainer class="d-flex overflow-x-auto gap-10 pb-0" width-free>
        <div
          v-for="image in data?.imageBeforeKeys"
          style="min-width: 160px"
          class="rounded-lg overflow-hidden"
          :key="image"
        >
          <CoreImage :image :images="data?.imageBeforeKeys" />
        </div>
      </CHContainer>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { OrderItemDTO, ServiceOptionDTO } from '@stealzone/shared';

useHead({ title: 'Staff Portal - QC' });
definePageMeta({ layout: 'staff-portal' });

const route = useRoute();
const user = useUser();
const isQCMaster = computed(() => user.value?.role.isQCMaster);

const selected = ref([]);
const loading = ref(false);

const reg = useRefreshState('order-item/ready-to-qc');
const { data, refresh } = useCachedGetFetch<OrderItemDTO>(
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

const title = computed(() => {
  const order = data.value?.order;
  return `#${order?.no} - ${data.value?.no} ${data.value?.itemCategory?.name}`;
});

const { orderItemConvertor } = useStatus();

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

const router = useRouter();

const handleRedirect = (opt: ServiceOptionDTO) => {
  if (user.value?.id != opt.latestStaffTask?.staff?.id) return;
  if (['P ', 'IP'].includes(opt.latestStaffTask?.status))
    router.push(`/staff-portal/task/${opt.latestStaffTask?.id}`);
  if (opt.latestStaffTask?.status == 'TU')
    router.push(`/staff-portal/pending/complete/${opt.latestStaffTask?.id}`);
};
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
      .c-service-item {
        padding-top: 15px;
        padding-bottom: 15px;
        border-bottom: 1px solid $grey-color;
        &:first-child {
          margin-top: 5px;
        }
        &:last-child {
          margin-bottom: 5px;
          border-bottom: 0;
        }
        .service-item {
          min-width: unset !important;
          width: 100%;
          padding: 0;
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
