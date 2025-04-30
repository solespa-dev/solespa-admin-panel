<template>
  <CHCard rounded="xl">
    <CHContainer class="title px-0">
      <div class="d-flex gap-12 pl-4 pl-sm-6 pl-md-10 w-100 align-center">
        <div :class="['status', status.type]"></div>
        <div class="my-2 w-100">
          <div class="title-3 no-line-height w-100" style="margin-bottom: 5px">
            {{ title }}
          </div>
          <div :class="[`${status.type}-status-text title-3`]">
            {{ status.value }}
          </div>
        </div>
      </div>

      <div
        class="d-flex align-center gap-15 pr-6 pr-md-8"
        style="justify-self: end"
      >
        <v-btn
          v-if="smAndDown"
          size="32"
          icon
          @click="$router.push(`/order/${order?.id}#${orderItem?.no}`)"
          variant="text"
        >
          <v-icon size="20">mdi-open-in-app</v-icon>
        </v-btn>
        <CHButton
          v-else
          @click="$router.push(`/order/${order?.id}#${orderItem?.no}`)"
          text="Order"
        >
          <Icon
            name="material-symbols:open-in-browser-rounded"
            color="white"
            size="16"
            class="mr-2"
          />
          Order
        </CHButton>
        <v-btn size="32" icon @click="stack.pop" variant="text">
          <v-icon size="20">mdi-close</v-icon>
        </v-btn>
      </div>
    </CHContainer>
    <v-card-text class="c-dialog-body pt-0 px-0 pb-6">
      <div class="dialog-body">
        <div class="c-top">
          <div class="d-flex justify-space-between gap-12 align-center">
            <div class="w-100">
              <OrderDetailBaseInfo
                class="px-4 px-sm-6 px-md-10 justify-start"
                label="Express"
                justify="start"
              >
                {{ orderItem?.isExpress ? 'Yes' : 'No' }}
              </OrderDetailBaseInfo>
              <!-- <OrderDetailBaseInfo
                class="px-4 px-sm-6 px-md-10 justify-start"
                label="Adjust Date"
                justify="start"
              >
                {{ orderItem?.adjustDate }}
              </OrderDetailBaseInfo> -->
              <div class="px-4 px-sm-6 px-md-10 w-100 mt-1">
                <OrderDetailItemRemark
                  class="action-bar w-100"
                  :orderItemId="orderItem?.id"
                  :orderId="order?.id"
                  default-keep
                />
              </div>
            </div>
          </div>
          <div class="c-service">
            <div class="service px-4 px-sm-6 px-md-10">
              <StaffTaskCardService
                v-for="serviceOption in serviceOption"
                :serviceOption
                :orderItem
                v-model="selecetedStaffTaskId"
              />
            </div>
          </div>
        </div>
        <div class="c-bottom px-4 px-sm-6 px-md-10 h-100">
          <OrderDetailItemProgress
            :item="orderItem"
            :order="order"
            v-if="!smAndDown"
          />
          <StaffTaskCardInfo
            class="pb-0 flex-1"
            :serviceOption="focusedServiceOption"
            :orderItem
          />
        </div>
      </div>
    </v-card-text>
  </CHCard>
</template>

<script setup lang="ts">
import type { StaffTaskDTO } from '@stealzone/shared';

const props = defineProps({ staffTaskId: { type: Number, required: true } });
const emits = defineEmits(['close']);

const { smAndDown } = useMediaQuery();
const reg = useRefreshState('staff-task');

const stack = useStackState();

const selecetedStaffTaskId = ref(props.staffTaskId);
const focusedServiceOption = computed(() =>
  serviceOption.value?.find(
    x => x.latestStaffTask?.id == selecetedStaffTaskId.value
  )
);

const { data: task } = useCachedGetFetch<StaffTaskDTO>(
  () => `/staff-task/one/${selecetedStaffTaskId.value ?? props.staffTaskId}`,
  { watch: [reg.state, () => selecetedStaffTaskId.value ?? props.staffTaskId] }
);

const order = computed(() => task?.value?.orderItem?.order);
const orderItem = computed(() => task?.value?.orderItem);

const serviceOption = computed(() => {
  return _orderBy(
    (task.value?.orderItem?.serviceOption ?? []).map(x => ({
      ...x,
      latestStaffTask: _maxBy(
        task.value?.orderItem.staffTask?.filter(
          y => y.serviceOption.id == x.id
        ),
        y => y.version
      ),
    })),
    x => x.latestStaffTask?.estStartedAt
  );
});

const { staffTaskConvertor } = useStatus();

const status = computed(() => staffTaskConvertor(task.value?.status as any));

const title = computed(() => {
  return `#${order.value?.no} - ${orderItem.value?.no} ${orderItem.value?.itemCategory?.name}`;
});
</script>

<style lang="scss" scoped>
.c-dialog-body {
  max-height: 80vh;
  height: fit-content;
  overflow: auto;
  .dialog-body {
    overflow: hidden;
    height: fit-content;
    .c-top {
      .c-service {
        width: 100%;
        overflow-x: auto;
        padding-bottom: 15px;
        border-bottom: 1px solid $grey-color;
        margin-top: 10px;
        .service {
          display: flex;
          gap: 16px;
          width: fit-content;
        }
      }
    }
    .c-bottom {
      display: flex;
      margin-top: 20px;
      gap: 24px;
      overflow-x: hidden;
      width: 100%;
    }
  }
}

.title {
  display: flex;
  justify-content: space-between;
  min-height: 55px;
  font-weight: bold;
  div {
    align-self: center;
  }
  .status {
    min-width: 18px;
    max-width: 18px;
    min-height: 18px;
    max-height: 18px;
    border-radius: 150%;
  }
}
.c-menu-content {
  border-radius: $secondary-border-radius !important;
  box-shadow: $primary-box-shadow !important;
}
</style>
