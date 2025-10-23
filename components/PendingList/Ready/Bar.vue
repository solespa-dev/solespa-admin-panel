<template>
  <div class="c-on-hold-code-bar cursor-pointer" v-ripple>
    <div class="c-identity">
      <div class="title-3">
        #{{ orderItem?.order?.no }} - {{ orderItem?.no }}
        {{ orderItem?.itemCategory?.name }}
      </div>
      <CoreChip
        type="error"
        v-if="!mdAndDown && (props.staffTask?.isTouchUpOverdue || isQCOverdue)"
      >
        Overdue
      </CoreChip>
    </div>
    <div class="mt-2 mb-1">
      <div class="body-2" v-for="option in services">
        {{ option?.service?.name }}
      </div>
    </div>
    <div class="text-caption rack-text mb-2">
      {{ toRackName(props.item?.rackRow) }}
    </div>
    <div class="d-flex gap-5 align-center">
      <div class="c-staff w-100 overflow-hidden">
        <v-icon size="18">mdi-account-outline</v-icon>
        <div class="title-4 text-truncate">
          {{ _uniq(staffs).join(', ') }}
        </div>
      </div>
      <CoreChip
        type="error"
        v-if="mdAndDown && (props.staffTask?.isTouchUpOverdue || isQCOverdue)"
      >
        Overdue
      </CoreChip>
    </div>
  </div>
</template>
<script setup lang="ts">
import type { OrderItemDTO, RackRowDTO, StaffTaskDTO } from '@stealzone/shared';

const props = defineProps({
  item: Object as PropType<OrderItemDTO>,
  staffTask: Object as PropType<StaffTaskDTO>,
  isReadyToComplete: Boolean,
});

const orderItem = computed(() => props.item ?? props.staffTask?.orderItem);
const services = computed(() => {
  if (props.item?.serviceOption) return props.item?.serviceOption;
  return [props.staffTask?.serviceOption];
});

const staffs = computed(() => {
  if (props.item?.staffTask)
    return props.item?.staffTask?.map(x => x?.staff?.name);
  return [props.staffTask?.staff?.name];
});

const dayjs = useDayjs();
// const lastTouchUpDate = computed(() => {
//   const touchUpDueDates = props.item?.staffTask?.map((x) => dayjs(x?.touchUpDueDate)) ?? [];
//   return _maxBy<Dayjs>(touchUpDueDates, (x: Dayjs) => x?.valueOf())?.format("DD.MM.YYYY");
// });

const { mdAndDown } = useMediaQuery();

const { qcInterval } = useSharedState();
const isQCOverdue = computed(() => {
  if (props.item?.lastTouchedUpAt)
    return dayjs().isAfter(
      dayjs(props.item?.lastTouchedUpAt)?.add(
        qcInterval.value?.value ?? 0,
        'hour'
      )
    );
  return false;
});

const toRackName = (rackRow?: RackRowDTO) => {
  if (rackRow == undefined) return 'Off Rack';
  return `${rackRow?.rack?.name} - ${rackRow?.name}`;
};
</script>

<style lang="scss" scoped>
.c-on-hold-code-bar {
  background-color: $grey-color;
  border-radius: $secondary-border-radius;
  padding: 18px 24px;
  width: 100%;
  min-height: 60px;
  .c-identity {
    display: flex;
    justify-content: space-between;
    gap: 15px;
    align-items: center;
  }

  .c-staff {
    display: flex;
    gap: 16px;
    background-color: white;
    border-radius: 50px;
    align-items: center;
    padding: 3px 12px;
    @media screen and (min-width: $lg) {
      padding: 4px 14px;
    }
  }
}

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
