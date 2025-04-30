<template>
  <CHContainer :class="['c-order-detail-side-item ', { 'pr-0': !smAndDown }]">
    <div
      :class="[
        'd-flex gap-10 justify-space-between align-center item-header',
        { 'item-header-active': props.selected },
      ]"
      v-ripple="{ class: `text-primary` }"
    >
      <div class="d-flex gap-12 align-center">
        <div class="title-3">
          # {{ props.item?.no }} - {{ props.item?.itemCategory?.name }}
        </div>
        <div class="d-flex gap-8 align-center">
          <v-icon color="yellow-darken-2" size="15" v-if="props.item.isExpress"
            >mdi-flash</v-icon
          >
          <v-icon v-if="props.item?.hasRemark" color="red" size="15"
            >mdi-message-bulleted</v-icon
          >
        </div>
      </div>
      <div :class="`subtitle-2 ${orderItemStatus.type}-text`">
        {{ orderItemStatus.value }}
      </div>
    </div>
    <CHDialog width="1000" v-for="opt in item.serviceOption" :key="opt.id">
      <template #activator="{ props: activator }">
        <div class="c-service-list" v-bind="activator">
          <div class="service">
            <div>
              <div class="top d-flex gap-10 w-100 justify-space-between">
                <div>
                  <div class="body-1">{{ opt?.service?.name }}</div>
                  <div class="body-2" v-if="opt?.service?.enableOption">
                    - {{ opt?.name }}
                  </div>
                </div>
                <div class="d-flex gap-8">
                  <CoreChip
                    :type="
                      staffTaskConvertor(opt?.latestStaffTask?.status)?.type
                    "
                  >
                    {{
                      staffTaskConvertor(opt?.latestStaffTask?.status)?.value
                    }}
                  </CoreChip>
                </div>
              </div>
              <StaffTaskTag
                :task="opt?.latestStaffTask"
                :orderItem="item"
                class="mt-2"
              />
            </div>
            <div class="c-info">
              <div class="info-body">
                <div>
                  {{
                    (opt?.latestStaffTask?.serviceOption?.duration ?? 0) <= 0
                      ? '-'
                      : `${$dayjs(opt.latestStaffTask?.estStartedAt).format('DD.MM.YYYY, hh:mm a')} - ${$dayjs(
                          opt.latestStaffTask?.estEndedAt
                        ).format('hh:mm a')}`
                  }}
                </div>
              </div>
              <div class="info-body">
                <v-icon size="18">mdi-account-outline</v-icon>
                <div>{{ opt.latestStaffTask?.staff?.name ?? '-' }}</div>
              </div>
            </div>
          </div>
        </div>
      </template>

      
      <StaffTaskCard :staffTaskId="opt?.latestStaffTask?.id!" />
    </CHDialog>
  </CHContainer>
</template>

<script setup lang="ts">
import type { OrderDTO, OrderItemDTO, StaffTaskDTO } from '@stealzone/shared';

const props = defineProps({
  item: { type: Object as PropType<OrderItemDTO>, default: [] },
  selected: Boolean,
  order: Object as PropType<OrderDTO>,
  staffOptions: Array,
});

const { smAndDown } = useMediaQuery();

const { staffTaskConvertor, orderItemConvertor } = useStatus();

const orderItemStatus = computed(() => orderItemConvertor(props.item?.status));

const reg = useRefreshState(['staff-task', 'order']);
const { data: staffTasks } = useCachedGetFetch<StaffTaskDTO>(
  `/staff-task/order-item/${props.item?.id}`,
  {
    watch: [reg.state],
  }
);

// const processedServiceOption = computed(() => {
//   return _orderBy(
//     (props.item?.serviceOption ?? []).map(x => ({
//       ...x,
//       staffTask: _orderBy(staffTasks.value, x => x.version, 'desc')?.find(
//         z => z.serviceOption?.id == x?.id
//       ),
//     })),
//     x => x.staffTask?.estStartedAt
//   );
// });
</script>

<style lang="scss" scoped>
.c-order-detail-side-item {
  display: flex;
  flex-direction: column;
  gap: 20px;
  cursor: pointer;
  padding-top: 20px;
  &:first-child {
    padding-top: 0;
  }
  .item-header {
    background-color: $grey-color;
    padding: 8px 14px;
    border-radius: $secondary-border-radius;
    transition: all 0.3s;
  }
  .item-header-active {
    background-color: $primary-light-color;
    .title-3 {
      color: $primary-color;
    }
  }

  .success-text {
    color: $success-dark-color;
  }
  .primary-text {
    color: $primary-color;
  }
  .info-text {
    color: $info-color;
  }
  .error-text {
    color: $error-dark-color;
  }
  .warning-text {
    color: $warning-dark-color;
  }
  .pending-text {
    color: $body-text-color;
  }
  .teal-text {
    color: $teal-dark-color;
  }
  .c-service-list {
    display: flex;
    flex-direction: column;
    gap: 15px;
    overflow: hidden;
    .service {
      padding: 4px 18px;
      padding-right: 0;
      border-left: 3px solid $primary-color;
      margin-left: 4px;
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 8px;
      overflow: hidden;
      .c-info {
        display: flex;
        gap: 20px;
        width: 100%;
        justify-content: space-between;
        .info-body {
          display: flex;
          gap: 10px;
          align-items: center;
          @extend .subtitle-2;
        }
      }
    }
  }
}
</style>
