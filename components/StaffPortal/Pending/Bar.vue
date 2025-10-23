<template>
  <CHContainer
    class="c-order-item-bar d-flex gap-10"
    v-ripple
    @click="$router.push(toPath)"
  >
    <div class="c-image">
      <CHObject
        v-if="!_isEmpty(orderItem?.mainImageKeys)"
        :objectKey="orderItem?.mainImageKeys![0]!"
        hide-action
      />
    </div>
    <div class="d-flex flex-column flex-1">
      <div class="d-flex gap-8 align-center">
        <div class="text-body-1 font-weight-bold">
          #{{ orderItem?.order?.no }} - {{ orderItem?.no }}
          {{ orderItem?.itemCategory?.name }}
        </div>
        <v-icon color="yellow-darken-2" size="18" v-if="orderItem?.isExpress">
          mdi-flash
        </v-icon>
        <v-icon
          v-if="props.orderItem?.hasRemark || props.staffTask?.hasRemark"
          color="red"
          size="18"
        >
          mdi-message-bulleted
        </v-icon>
      </div>
      <div v-if="props.staffTask" class="text-body-2 mt-1">
        {{ props.staffTask?.serviceOption?.service?.name }}
      </div>
      <div v-else class="text-body-2 mt-1">
        <div
          v-for="so in _slice(
            orderItem.serviceOption,
            0,
            orderItem.serviceOption?.length > 3 ? 2 : 3
          )"
        >
          {{ so.service?.name }}
        </div>
        <div v-if="orderItem.serviceOption?.length > 3">More ...</div>
      </div>
      <div class="text-caption rack-text mt-1">
        {{
          props?.orderItem?.rackRow
            ? `${props?.orderItem?.rackRow?.rack?.name ?? ''} ${props?.orderItem?.rackRow?.name ?? ''}`
            : 'Off Rack'
        }}
      </div>
      <div class="d-flex align-end flex-column mt-1">
        <b
          class="font-weight-semibold text-body-2"
          style="color: red"
          v-if="timer == '' && !props.toComplete"
        >
          {{ timer }}
        </b>
        <div
          :class="[
            'font-weight-semibold text-body-2 timer text-end text-no-wrap',
            { 'error-timer': _startsWith(timer, '-') },
          ]"
        >
          {{ timer }}
        </div>
      </div>
    </div>
  </CHContainer>
</template>

<script lang="ts" setup>
import type { OrderItemDTO, StaffTaskDTO } from '@stealzone/shared';

const props = defineProps({
  orderItem: Object as PropType<OrderItemDTO>,
  staffTask: Object as PropType<StaffTaskDTO>,
  toComplete: Boolean,
  toEditableQC: Boolean,
});

const dayjs = useDayjs();

const { qcInterval } = useSharedState();

const orderItem = computed(() => props.orderItem ?? props.staffTask?.orderItem);
const toPath = computed(() => {
  const type = props.toComplete ? 'complete' : 'qc';
  const id = props.toComplete ? props.staffTask?.id : orderItem.value?.id;
  if (props.toEditableQC) return `/staff-portal/qc/${id}`;
  return `/staff-portal/pending/${type}/${id}`;
});

const timer = ref('');
const interval = ref();

onBeforeMount(() => {
  interval.value = setInterval(() => {
    let hours = dayjs(
      props.toComplete
        ? props.staffTask?.touchUpDueDate
        : dayjs(orderItem.value?.lastTouchedUpAt).add(
            qcInterval.value?.value,
            'hour'
          )
    ).diff(dayjs(), 'hours');
    const days = Math.floor(hours / 24);
    hours = hours - days * 24;
    // if (days < 0) timer.value = '';
    // else
    timer.value = `${days != 0 ? `${days} day ` : ''}${days == 0 && hours < 1 ? '> 1' : hours} hour`;
  }, 1000);
});

onBeforeUnmount(() => {
  clearInterval(interval.value);
});

// const title = computed(() => {
//   return `#${}`
//   #{{ props.orderItem?.order?.no }} - {{ props.orderItem?.no }}
//             {{ props.orderItem?.itemCategory?.name }}
// })
</script>

<style lang="scss" scoped>
.c-order-item-bar {
  border-bottom: 1px solid $grey-color;
  padding-bottom: 15px;
  padding-top: 15px;

  .timer {
    color: $success-dark-color;
  }
  .error-timer {
    color: $error-dark-color;
  }
}
.c-image {
  min-height: 90px;
  height: 90px;
  min-width: 90px;
  width: 90px;
  border-radius: $secondary-border-radius;
  overflow: hidden;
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
