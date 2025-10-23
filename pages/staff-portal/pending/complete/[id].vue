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
            @click="$router.back()"
          >
            <v-icon size="24">mdi-chevron-left</v-icon>
          </v-btn>
          <div class="title-2 header-text">{{ title }}</div>
        </div>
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
          <StaffPortalRackManager :orderItem="data?.orderItem" />
        </CHDialog>
      </CHContainer>
      <CHContainer
        class="d-flex justify-space-between w-100 header-text mb-1 py-0"
      >
        <div class="subtitle-1">Express:</div>
        <CoreIndicatorBoolean :value="orderItem?.isExpress" />
      </CHContainer>
      <CHContainer class="d-flex justify-space-between w-100 mb-1 py-0">
        <OrderDetailItemRemark
          class="action-bar w-100 mt-1"
          :orderItemId="orderItem?.id"
          :orderId="orderItem?.order?.id"
          default-keep
          white
        />
      </CHContainer>
    </div>
    <CHContainer class="flex-1 py-0 overflow-hidden" width-free>
      <div class="c-service">
        <CHContainer class="service py-0">
          <StaffTaskCardService
            class="service-item"
            v-for="opt in serviceOption"
            :serviceOption="opt"
            :orderItem
            white
            :minWidth="320"
            :highlight="data?.serviceOption?.id == opt?.id"
            forQc
            readonly
            :hideDetail="data?.serviceOption?.id != opt?.id"
          />
        </CHContainer>
      </div>
    </CHContainer>

    <div>
      <CHContainer width-free class="title-4 pb-0">Before:</CHContainer>
      <CHContainer class="d-flex overflow-x-auto gap-10 pb-0" width-free>
        <div
          v-for="image in orderItem?.imageBeforeKeys"
          style="min-width: 180px"
          class="rounded-lg overflow-hidden"
          :key="image"
        >
          <CoreImage :image :images="orderItem?.imageBeforeKeys" />
        </div>
      </CHContainer>
    </div>

    <CHContainer class="mt-4 py-0" v-if="data?.touchedUpAt == null" width-free>
      <OrderDetailBaseActionBar
        label="Touch Up"
        style="background-color: white"
      >
        <CHButton
          @click="handleTouchUp"
          color="success"
          :disabled="confirmPending"
          >Confirm</CHButton
        >
      </OrderDetailBaseActionBar>
    </CHContainer>
  </div>
</template>

<script lang="ts" setup>
import type { StaffTaskDTO } from '@stealzone/shared';

useHead({ title: 'Staff Portal - QC' });
definePageMeta({ layout: 'staff-portal' });

const route = useRoute();
const router = useRouter();

const reg = useRefreshState('order-item/ready-to-complete');
const { data, refresh } = await useCachedGetFetch<StaffTaskDTO>(
  `/staff-task/one/${route.params?.id}`,
  { watch: [reg.state] }
);

const order = computed(() => data?.value?.orderItem?.order);
const orderItem = computed(() => data?.value?.orderItem);

const serviceOption = computed(() => {
  return _orderBy(
    (data.value?.orderItem?.serviceOption ?? []).map(x => ({
      ...x,
      latestStaffTask: _maxBy(
        data.value?.orderItem.staffTask?.filter(
          y => y.serviceOption.id == x.id
        ),
        y => y.version
      ),
    })),
    x => x.latestStaffTask?.estStartedAt
  );
});

const title = computed(() => {
  const order = orderItem.value?.order;
  return `#${order?.no} - ${orderItem.value?.no} ${orderItem.value?.itemCategory?.name}`;
});

const imageBlob = ref([]);

const snakbar = useSnackbar();
const confirmPending = ref(false);
const handleTouchUp = () => {
  const formData = new FormData();
  for (const image of imageBlob.value) formData.append('newFile', image);

  confirmPending.value = true;

  usePatchFetch(`/staff-task/touch-up/${route.params?.id}`, {
    body: formData,
    onSuccess: () => {
      snakbar.success('Updated');
      openRackManager.value = true;
      // router.back();
    },
    onError: () => (confirmPending.value = false),
  });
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
    padding: 20px 10px 10px;
    .header-text {
      color: white !important;
    }
  }

  .c-service {
    width: 100%;
    height: 100%;
    border-bottom: 1px solid $grey-color;
    overflow-y: auto;
    background: white;
    border-radius: $primary-border-radius;

    .service {
      display: flex;
      flex-direction: column;
      width: 100%;
      height: fit-content;
      .service-item {
        padding: 15px 0;
        border-bottom: 1px solid $primary-border-color;
        border-radius: unset !important;
        &:first-child {
          margin-top: 5px;
        }
        &:last-child {
          margin-bottom: 5px;
          border-bottom: 0;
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
