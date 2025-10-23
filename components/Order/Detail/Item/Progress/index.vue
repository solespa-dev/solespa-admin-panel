<template>
  <div class="c-progress d-flex flex-column">
    <div class="progress flex-fill">
      <OrderDetailItemProgressMilestone title="Order Received" position="top">
        by {{ props.order?.branch?.name }} <br />
        Assigned to <span class="link">{{ staff }}</span>
      </OrderDetailItemProgressMilestone>
      <OrderDetailItemProgressMilestone title="Work Scheduled">
        on
        {{
          $dayjs(groupedStaffTask?.firstScheduledOn)?.format(
            'DD.MM.YYYY, hh:mm a'
          )
        }}
      </OrderDetailItemProgressMilestone>
      <div
        v-for="(timeline, i) in _sortBy(groupedStaffTask?.timeline, x => x[0])"
        :key="timeline[0]"
      >
        <OrderDetailItemProgressMilestone
          :hide-date="i < groupedStaffTask?.timeline?.length - 1"
          v-if="timeline[1]?.type == 'reassign'"
          title="Reassigned"
          :time="timeline[1]?.time"
        >
          {{ timeline[1]?.taskName }} <br />
          By: {{ timeline[1]?.value?.reassignedBy?.name }} |
          {{ timeline[1]?.value?.oldStaff?.name }}
          <v-icon size="12">mdi-arrow-right</v-icon>
          {{ timeline[1]?.value?.newStaff?.name }}
        </OrderDetailItemProgressMilestone>
        <OrderDetailItemProgressMilestone
          :hide-date="i < groupedStaffTask?.timeline?.length - 1"
          v-if="timeline[1]?.type == 'return'"
          title="Returned"
          :time="timeline[1]?.time"
          titleColor="error"
        >
          By: {{ timeline[1]?.value?.returnedBy?.name }} | PIC:
          {{ timeline[1]?.value?.staff?.name }}
        </OrderDetailItemProgressMilestone>
        <OrderDetailItemProgressMilestone
          :hide-date="i < groupedStaffTask?.timeline?.length - 1"
          v-if="timeline[1]?.type == 'task-reject'"
          title="Task Rejected"
          titleColor="dangerous"
          :time="timeline[1]?.time"
        >
          {{ timeline[1]?.taskName }} <br />
          By: {{ timeline[1]?.value?.staff?.name }} | PIC:
          {{ timeline[1]?.value?.pic?.name }}
        </OrderDetailItemProgressMilestone>
        <OrderDetailItemProgressMilestone
          :hide-date="i < groupedStaffTask?.timeline?.length - 1"
          v-if="timeline[1]?.type == 'touchup-reject'"
          title="Touch-up Rejected"
          titleColor="dangerous"
          :time="timeline[1]?.time"
        >
          {{ timeline[1]?.taskName }} <br />
          By: {{ timeline[1]?.value?.staff?.name }} | PIC:
          {{ timeline[1]?.value?.pic?.name }}
        </OrderDetailItemProgressMilestone>
        <OrderDetailItemProgressMilestone
          :hide-date="i < groupedStaffTask?.timeline?.length - 1"
          v-if="timeline[1]?.type == 'task-complete'"
          title="Task Completed"
          :time="timeline[1]?.time"
          titleColor="success"
        >
          <template
            #date-prepend
            v-if="timeline[1]?.value?.isPreviousTaskOverdue"
          >
            <b
              class="caption error-status-text mb-1"
              style="font-weight: bold; margin-top: 6px"
              >Overdue !</b
            >
          </template>
          {{ timeline[1]?.taskName }} <br />
          PIC: {{ timeline[1]?.value?.staff?.name }}
        </OrderDetailItemProgressMilestone>
        <OrderDetailItemProgressMilestone
          :hide-date="i < groupedStaffTask?.timeline?.length - 1"
          v-if="timeline[1]?.type == 'touchup-complete'"
          title="Touch-up Completed"
          :time="timeline[1]?.time"
          titleColor="info"
        >
          <template #date-prepend v-if="timeline[1]?.value?.isTouchUpOverdue">
            <b
              class="caption error-status-text mb-1"
              style="font-weight: bold; margin-top: 6px"
              >Overdue !</b
            >
          </template>
          {{ timeline[1]?.taskName }} <br />
          PIC: {{ timeline[1]?.value?.staff?.name }}
        </OrderDetailItemProgressMilestone>
        <OrderDetailItemProgressMilestone
          :hide-date="i < groupedStaffTask?.timeline?.length - 1"
          v-if="timeline[1]?.type == 'adjust-date'"
          title="Date Adjusted"
          :time="timeline[1]?.time"
        >
          By: {{ timeline[1]?.value?.adjustedBy?.name }} |
          {{ getAdjustDateInfo(timeline[1]?.value) }}
        </OrderDetailItemProgressMilestone>
        <OrderDetailItemProgressMilestone
          :hide-date="i < groupedStaffTask?.timeline?.length - 1"
          v-if="timeline[1]?.type == 'qc-approve'"
          title="Qc Approved"
          :time="timeline[1]?.time"
        >
          {{ timeline[1]?.value?.staff?.name }}
        </OrderDetailItemProgressMilestone>
        <OrderDetailItemProgressMilestone
          :hide-date="i < groupedStaffTask?.timeline?.length - 1"
          :position="
            i == groupedStaffTask?.timeline?.length - 1 ? 'bottom' : 'middle'
          "
          v-if="timeline[1]?.type == 'pickup'"
          title="Picked Up"
          :time="timeline[1]?.time"
        >
          {{ timeline[1]?.value?.pickedUpBy?.name }}
        </OrderDetailItemProgressMilestone>

        <OrderDetailItemProgressMilestone
          :hide-date="i < groupedStaffTask?.timeline?.length - 1"
          :position="
            i == groupedStaffTask?.timeline?.length - 1 ? 'bottom' : 'middle'
          "
          v-if="timeline[1]?.type == 'Shipped'"
          title="Shipped"
          :time="timeline[1]?.time"
        >
          ({{ timeline[1]?.value?.courierCompany?.name }})
          {{ timeline[1]?.value?.trackingNo }}
        </OrderDetailItemProgressMilestone>

        <OrderDetailItemProgressMilestone
          :hide-date="i < groupedStaffTask?.timeline?.length - 1"
          :position="
            i == groupedStaffTask?.timeline?.length - 1 ? 'bottom' : 'middle'
          "
          v-if="timeline[1]?.type == 'Delivered'"
          title="Delivered"
          :time="timeline[1]?.time"
        >
          {{ timeline[1]?.value?.pickedUpBy?.name }}
        </OrderDetailItemProgressMilestone>

        <OrderDetailItemProgressEditOrder
          v-if="timeline[1]?.type == 'normal'"
          :title="timeline[1]?.title"
          :time="timeline[1]?.time"
          :value="timeline[1]?.value"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { OrderItemDTO, OrderDTO, OrderLogDTO } from '@stealzone/shared';

import type { Dayjs } from 'dayjs';

const props = defineProps({
  item: Object as PropType<OrderItemDTO>,
  order: Object as PropType<OrderDTO>,
});

const reg = useRefreshState('staff-task');
const { data } = useCachedGetFetch<OrderItemDTO>(
  () => `/order-item/timeline/${props.item?.id}`,
  { watch: [reg.state, () => props.item] }
);

const shipmentReg = useRefreshState('shipment-tracking');
const { data: shipmentTracking } = useCachedGetFetch<OrderItemDTO>(
  () => `/shipment-tracking/order/${props.order?.id}`,
  { watch: [shipmentReg.state] }
);

const { data: orderLog } = useCachedGetFetch<OrderLogDTO[]>(
  () => `/order-log/order/${props.order?.id}`,
  { watch: [shipmentReg.state] }
);

const dayjs = useDayjs();

const groupedStaffTask = computed(() => {
  const obj: {
    firstScheduledOn: Dayjs;
    timeline: {
      [time: number]: {
        type:
          | 'reassign'
          | 'return'
          | 'assign'
          | 'task-complete'
          | 'touchup-complete'
          | 'adjust-date'
          | 'qc-approve'
          | 'pickup'
          | 'Shipped'
          | 'Delivered'
          | 'task-reject'
          | 'touchup-reject'
          | 'normal';
        value: Record<string, any>;
        taskName?: string;
        time: string;
        title: string;
      };
    };
  } = {};
  obj.firstScheduledOn = dayjs(
    _minBy(data?.value?.staffTask, x => dayjs(x?.estStartedAt).valueOf())
      ?.estStartedAt
  );
  obj.timeline = {};
  data?.value?.staffTask?.forEach(x => {
    if (!_isEmpty(x?.staffTaskReassignTracking))
      x?.staffTaskReassignTracking.forEach(
        y =>
          (obj.timeline[dayjs(y.createdAt).valueOf()] = {
            time: y.createdAt,
            type: 'reassign',
            value: y,
            taskName: x?.serviceOption.service?.name,
          })
      );
    if (!_isEmpty(x?.staffTaskReturnTracking))
      x?.staffTaskReturnTracking.forEach(
        y =>
          (obj.timeline[dayjs(y.createdAt).valueOf()] = {
            time: y.createdAt,
            type: 'return',
            value: y,
            taskName: x?.serviceOption.service?.name,
          })
      );

    if (!_isEmpty(x?.staffTaskQcRejectedTracking))
      x?.staffTaskQcRejectedTracking.forEach(
        y =>
          (obj.timeline[dayjs(y.createdAt).valueOf()] = {
            time: y.createdAt,
            type: 'task-reject',
            value: { ...y, pic: x?.staff },
            taskName: x?.serviceOption.service?.name,
          })
      );
    if (!_isEmpty(x?.staffTaskQcTouchUpRejectedTracking))
      x?.staffTaskQcTouchUpRejectedTracking.forEach(
        y =>
          (obj.timeline[dayjs(y.createdAt).valueOf()] = {
            time: y.createdAt,
            type: 'touchup-reject',
            value: { ...y, pic: x?.staff },
            taskName: x?.serviceOption.service?.name,
          })
      );
    if (x.completedAt)
      obj.timeline[dayjs(x.completedAt).valueOf()] = {
        time: x.completedAt,
        type: 'task-complete',
        value: x,
        taskName: x?.serviceOption.service?.name,
      };
    if (x.touchedUpAt)
      obj.timeline[dayjs(x.touchedUpAt).valueOf()] = {
        time: x.touchedUpAt,
        type: 'touchup-complete',
        value: x,
        taskName: x?.serviceOption.service?.name,
      };
  });

  if (!_isEmpty(data?.value?.orderItemPickupTracking))
    data?.value?.orderItemPickupTracking.forEach(
      y =>
        (obj.timeline[dayjs(y.createdAt).valueOf()] = {
          time: y.createdAt,
          type: 'pickup',
          value: y,
        })
    );
  if (!_isEmpty(data?.value?.orderItemAdjustDateTracking))
    data?.value?.orderItemAdjustDateTracking.forEach(
      y =>
        (obj.timeline[dayjs(y.createdAt).valueOf()] = {
          time: y.createdAt,
          type: 'adjust-date',
          value: y,
        })
    );
  if (!_isEmpty(data?.value?.orderItemQcApprovedTracking))
    data?.value?.orderItemQcApprovedTracking.forEach(
      y =>
        (obj.timeline[dayjs(y.createdAt).valueOf()] = {
          time: y.createdAt,
          type: 'qc-approve',
          value: y,
        })
    );

  (shipmentTracking.value ?? [])?.forEach(y => {
    obj.timeline[dayjs(y.createdAt).valueOf()] = {
      time: y.createdAt,
      type: JSON.parse(y.content).status,
      value: JSON.parse(y.content),
    };
  });

  (orderLog.value ?? [])?.forEach(y => {
    let title;
    if (y.type == 0) title = 'Edit Order';

    obj.timeline[dayjs(y.createdAt).valueOf()] = {
      time: y.createdAt,
      title,
      type: 'normal',
      value: y,
    };
  });

  return { ...obj, timeline: Object.entries(obj.timeline) };
});

const itemTaskStartAt = computed(
  () => _minBy(props.item?.staffTask, x => x.estStartedAt)?.estStartedAt
);
const staff = computed(() =>
  _uniq(props.item?.staffTask?.map(x => x.staff?.name)).join(', ')
);

const getAdjustDateInfo = (v: any) => {
  return dayjs(v.newDateAdjustment).format('DD.MM.YYYY');
};
</script>

<style lang="scss" scoped>
.c-progress {
  width: 100%;
  max-width: 380px;
  min-width: 240px;
  .progress {
    background-color: $grey-color;
    border-radius: $secondary-border-radius;
    height: 100%;
    width: 100%;
    overflow-y: auto;
    min-height: 360px;
    max-height: 360px;
    overflow: auto;
    padding: 6px 10px;
    @media screen and (min-width: $xs) {
      padding: 8px 12px;
    }
    @media screen and (min-width: $md) {
      padding: 12px 16px;
    }
    @media screen and (min-width: $lg) {
      padding: 16px 20px;
    }
    @media screen and (min-width: $xl) {
      padding: 20px 24px;
    }
  }
}
.link {
  text-decoration: underline;
  font-style: italic;
}
</style>
