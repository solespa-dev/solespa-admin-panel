<template>
  <CHCard>
    <CHContainer class="pb-0">
      <div class="d-flex justify-space-between mb-1">
        <h3>#{{ orderItem?.no }}</h3>
        <CoreChip :type="statusInfo?.type">{{ statusInfo?.value }}</CoreChip>
      </div>
      <div class="text-body-2">{{ orderItem?.serviceName }}</div>
      <div class="text-caption mb-2">Rack: {{ orderItem?.rackName ?? 'Off Rack'}}</div>
      <OrderDetailItemRemark
        class="w-100 px-1 pt-0 pb-2"
        :orderItemId="orderItem?.id"
        :orderId="orderItem?.orderId"
        default-keep
        white
      />
      <v-divider class="mb-3"></v-divider>
    </CHContainer>

    <CHContainer v-if="firstImage" class="py-0">
      <div
        v-for="service in _orderBy(orderItem?.services, x =>
          $dayjs(x.estStartedAt).valueOf()
        )"
        class="d-flex justify-space-between mb-2 px-2"
      >
        <div>
          <div class="text-caption">{{ service.serviceName }}</div>
          <div class="d-flex gap-10 text-caption">
            <div class="font-weight-semibold">{{ service.staffName }}</div>
            <div>
              -
              {{ $dayjs(service.estStartedAt).format('DD.MM.YYYY hh:mm a') }}
            </div>
          </div>
        </div>
        <CoreChip :type="staffTaskConvertor(service.status)?.type" small>
          {{ staffTaskConvertor(service.status).value }}
        </CoreChip>
      </div>
      <div class="d-flex gap-10 py-1">
        <div class="c-image">
          <CHObject :objectKey="firstImage" hide-action />
        </div>
        <div>
          <div class="text-caption mb-1">Current Est. Completion Date:</div>
          <div class="text-body-2 font-weight-semibold">
            {{ $dayjs(orderItem?.estimatedPickupDate).format('DD.MM.YYYY') }}
            <span style="font-size: 10px">
              {{ $dayjs(orderItem?.estimatedPickupDate)?.format('ddd') }}
            </span>
            <b class="font-weight-semibold">
              ({{
                $dayjs(orderItem?.estimatedPickupDate).diff($dayjs(), 'day')
              }}
              left)</b
            >
          </div>
          <div class="text-caption mt-2 mb-1">New Est. Completion Date:</div>

          <div class="text-body-2 font-weight-semibold">
            <div v-if="selected?.id == -1">On Time 👍🏻</div>
            <span v-else-if="selected">
              {{ untilDate?.format('DD.MM.YYYY') }}
              <span style="font-size: 10px">
                {{ untilDate?.format('ddd') }}
              </span>
              <b class="font-weight-semibold">
                ({{ $dayjs(untilDate).diff($dayjs(), 'day') }} left)
              </b>
            </span>
            <span v-else>-</span>
          </div>
        </div>
      </div>
      <v-divider class="mt-3"></v-divider>
    </CHContainer>

    <CHContainer
      class="d-flex align-center justify-center w-100 pb-5 pt-2 text-body-1 font-weight-semibold"
    >
      <div class="text-body-2 text-center">
        Please <b>select</b> the <b>extra days</b> you need to complete this
        order:
      </div>
    </CHContainer>
    <CHContainer class="d-flex flex-wrap mb-3 py-0" style="gap: 8px 6px">
      <div
        size="small"
        :class="[
          'option text-body-2 font-weight-semibold w-100 text-center',
          selected?.id == -1 ? 'bg-success' : 'text-success bg-successLight',
        ]"
        @click="selected = { id: -1, day: 0 }"
        v-if="
          $dayjs(orderItem?.estimatedPickupDate).isAfter(
            $dayjs().startOf('date')
          ) ||
          $dayjs(orderItem?.estimatedPickupDate).isSame(
            $dayjs().startOf('date')
          )
        "
      >
        Yes, On Time
      </div>
      <div
        v-for="d in data"
        size="small"
        :class="[
          'option text-body-2 font-weight-semibold',
          selected?.id == d?.id ? 'bg-error' : 'text-error bg-errorLight',
        ]"
        @click="selected = d"
      >
        {{ d.text }}
      </div>
    </CHContainer>
    <CHContainer class="py-0 mt-1" style="font-size: 10px">
      <i>This information will be automatically updated to the customer.</i>
    </CHContainer>
    <CHContainer class="d-flex justify-end">
      <CHButton :disabled="selected == undefined" @click="handleSubmit">
        Confirm
      </CHButton>
    </CHContainer>
  </CHCard>
</template>

<script lang="ts" setup>
import type {
  OrderItemStatus,
  OrderItemToRespondDTO,
  ServiceCategoryDelayOptionDTO,
} from '@stealzone/shared';

const props = defineProps({
  orderItem: Object as PropType<OrderItemToRespondDTO>,
});

const selected = ref();

const firstImage = computed(() => {
  const images = _compact([
    props.orderItem?.imageKey,
    ...(props.orderItem?.imageBeforeKeys ?? []),
  ]);
  if (images.length > 0) return images[0];
  return null;
});

const untilDate = computed(() => {
  const temp = dayjs(props.orderItem?.estimatedPickupDate).isBefore(dayjs())
    ? undefined
    : props.orderItem?.estimatedPickupDate;

  return dayjs(temp).add(selected.value?.day ?? 0, 'day');
});

const { orderItemConvertor, staffTaskConvertor } = useStatus();
const statusInfo = computed(() =>
  props.orderItem?.status
    ? orderItemConvertor(props.orderItem?.status as OrderItemStatus)
    : undefined
);

const dayjs = useDayjs();

const dueDate = computed(() =>
  dayjs(props.orderItem?.estimatedPickupDate).isSame(dayjs(), 'date')
    ? 'today'
    : dayjs(props.orderItem?.estimatedPickupDate).format('DD.MM.YYYY (ddd)')
);

const { data } = useCachedGetFetch<ServiceCategoryDelayOptionDTO[]>(
  () =>
    `/service-category-delay-option/service-category/${props.orderItem?.serviceCategoryId}`,
  { watch: [() => props.orderItem?.serviceCategoryId] }
);

const snackbar = useSnackbar();
const stack = useStackState();

const handleSubmit = () => {
  usePostFetch(`response`, {
    body: {
      orderItem: {
        id: props.orderItem?.id,
        estimatedPickupDate: props.orderItem?.estimatedPickupDate,
      },
      day: selected.value.day,
    },
    onSuccess: () => {
      snackbar.success('Successfully updated');
      stack.pop();
    },
  });
};
</script>

<style lang="scss" scoped>
.c-image {
  min-width: 100px;
  width: 100px;
  min-height: 100px;
  height: 100px;
  border-radius: $secondary-border-radius;
  overflow: hidden;
}

.option {
  cursor: pointer;
  padding: 7px 15px;
  border-radius: 12px;
}
</style>
