<template>
  <CHCard rounded="xl">
    <CHContainer v-if="!openRackManager" class="title px-0">
      <div class="d-flex justify-space-between flex-wrap gap-10 w-100">
        <div class="d-flex gap-12 pl-4 pl-sm-6 pl-md-10 w-100 align-center">
          <div :class="['status', isReadyToComplete ? 'success' : 'primary']" />
          <div
            class="d-flex justify-space-between w-100 flex-wrap align-center gap-5 my-2"
          >
            <div class="title-3 no-line-height">{{ title }}</div>
            <div
              :class="[
                `${isReadyToComplete ? 'success' : 'primary'}-status-text title-3`,
              ]"
            >
              {{ isReadyToComplete ? 'Pending Touch Up' : 'Pending QC' }}
            </div>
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
    </CHContainer>

    <v-card-text v-if="!openRackManager" class="c-dialog-body pt-0 px-0 pb-6">
      <OrderDetailBaseInfo
        class="px-4 px-sm-6 px-md-10"
        label="Express"
        justify="start"
      >
        {{ data?.isExpress ? 'Yes' : 'No' }}
      </OrderDetailBaseInfo>
      <div class="px-4 px-sm-6 px-md-10 w-100">
        <OrderDetailItemRemark
          class="action-bar w-100 mt-2"
          :orderItemId="data?.id"
          :orderId="data?.order?.id"
          default-keep
        />
      </div>
      <div class="dialog-body">
        <div class="c-left" v-if="props.staffTaskId == undefined">
          <div class="c-service">
            <div class="service pl-4 pl-sm-6 pl-md-10 pr-5">
              <div
                v-for="opt in serviceOption"
                class="d-flex align-center gap-10"
              >
                <v-checkbox-btn
                  v-if="!isReadyToComplete && !smAndDown"
                  v-model="selected"
                  :value="opt?.latestStaffTask?.id ?? ''"
                />
                <StaffTaskCardService
                  style="max-width: 380px"
                  :serviceOption="opt"
                  :orderItem="data"
                  v-ripple
                  v-model="selecetedStaffTaskId"
                  :forQc="!isReadyToComplete"
                >
                  <v-checkbox-btn
                    v-if="!isReadyToComplete && smAndDown"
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
            'c-right mt-4 mt-md-5 pr-4 pr-sm-6 pr-md-10',
            props.staffTaskId == undefined ? 'pl-5' : 'pl-4 pl-sm-6 pl-md-10',
          ]"
        >
          <StaffTaskCardInfo
            :serviceOption="focusedServiceOption"
            :orderItem="data"
            hide-action
          />
          <!-- <OrderDetailItemProgress :item="data" :order="data?.order" style="max-width: unset" /> -->
        </div>
      </div>
      <OrderDetailBaseActionBar
        class="mt-6 mx-4 mx-sm-6 mx-md-10"
        label="Complete Touch Up"
        v-if="isReadyToComplete"
      >
        <CHButton @click="handleTouchUp" color="success">Confirm</CHButton>
      </OrderDetailBaseActionBar>
      <OrderDetailBaseActionBar
        class="mt-6 mx-4 mx-sm-6 mx-md-10"
        label="Quality Check"
        v-else-if="smAndDown"
      >
        <CHDialog
          button-icon="mdi-close"
          button-color="error"
          :disabled="_isEmpty(selected)"
          width="280px"
          :loading
        >
          <CHCard :min-height="120" :min-width="100">
            <CHContainer>
              <h3 class="font-weight-semibold mt-4 mb-6 text-center">
                Type of Reject
              </h3>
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
                class="w-100 mb-5"
                size="48"
                text="Reject Touch Up"
                icon="mdi-close"
                color="error"
                variant="outlined"
                :loading
              />
            </CHContainer>
          </CHCard>
        </CHDialog>
        <CHButton @click.once="handleApprove" icon="mdi-check" />
      </OrderDetailBaseActionBar>
      <OrderDetailBaseActionBar
        class="mt-6 mx-4 mx-sm-6 mx-md-10"
        label="Quality Check"
        v-else
      >
        <CHButton
          color="error"
          :disabled="_isEmpty(selected)"
          @click.once="handleRejectTouchUp"
          text="Reject Touch-up"
          :loading
          variant="tonal"
        />
        <div
          style="border-right: 1px solid rgba(0, 0, 0, 0.075)"
          class="mx-2 my-1"
        ></div>
        <CHButton
          color="error"
          :disabled="_isEmpty(selected)"
          @click.once="handleReject"
          text="Reject"
          :loading
        />
        <CHButton @click.once="handleApprove" text="Approve" :loading />
      </OrderDetailBaseActionBar>
    </v-card-text>
    <StaffPortalRackManager v-if="openRackManager" :orderItem="data" />
  </CHCard>
</template>

<script setup lang="ts">
import type { OrderItemDTO, StaffTaskDTO } from '@stealzone/shared';
const props = defineProps({
  item: Object as PropType<OrderItemDTO>,
  staffTaskId: { type: Number, required: true },
  isReadyToComplete: Boolean,
});
const emits = defineEmits(['close']);

const { smAndDown } = useMediaQuery();
const reg = useRefreshState('order-item');

const openRackManager = ref(false);
const stack = useStackState();

const { data } = await useCachedGetFetch<OrderItemDTO>(
  () => `/order-item/one/${props.item?.id}`,
  { watch: [reg.state, () => props.item] }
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

const selecetedStaffTaskId = ref();
const focusedServiceOption = computed(() =>
  serviceOption.value.find(
    x => x.latestStaffTask?.id == selecetedStaffTaskId.value
  )
);

watch(serviceOption, x => {
  if (selecetedStaffTaskId.value == undefined) {
    selecetedStaffTaskId.value = props.staffTaskId ?? x[0]?.latestStaffTask?.id;
  }
});

const selected = ref([]);
const loading = ref(false);

const serviceSelected = ref(serviceOption.value[0]);

const title = computed(() => {
  const order = data.value?.order;
  return `#${order?.no} - ${data.value?.no} ${data.value?.itemCategory?.name}`;
});

const snackbar = useSnackbar();

const handleTouchUp = () => {
  loading.value = true;
  usePatchFetch(`/staff-task/touch-up/${props.staffTaskId}`, {
    onSuccess: () => {
      snackbar.success('Touch-up completed!');
      openRackManager.value = true;
    },
  });
  loading.value = false;
};

const handleRejectTouchUp = async () => {
  loading.value = true;
  await usePatchFetch(`/order-item/reject-touchup/${props.item?.id}`, {
    body: { selected: selected.value },
    onSuccess: () => {
      snackbar.success('Touch-up rejected!');
      openRackManager.value = true;
    },
  });
  loading.value = false;
};

const handleReject = async () => {
  loading.value = true;
  await usePatchFetch(`/order-item/reject/${props.item?.id}`, {
    body: { selected: selected.value },
    onSuccess: () => {
      snackbar.success('Tasks rejected!');
      openRackManager.value = true;
    },
  });
  loading.value = false;
};
const handleApprove = async () => {
  loading.value = true;
  await usePatchFetch(`/order-item/approve/${props.item?.id}`, {
    onSuccess: () => {
      snackbar.success('Item approved!');
      openRackManager.value = true;
    },
  });
  loading.value = false;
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

  .status {
    min-width: 15px;
    max-width: 15px;
    min-height: 15px;
    max-height: 15px;
    border-radius: 150%;
  }
}
</style>
