<template>
  <div class="d-flex flex-column overflow-hidden h-100">
    <POSService
      isMobile
      :orderItem="order.orderItem"
      hide-remark
      hide-setting
      class="flex-1"
      style="border-radius: 0px !important"
      hideEstimator
    />
    <v-divider></v-divider>

    <CHContainer style="min-height: 180px">
      <div class="d-flex flex-column gap-8">
        <div class="d-flex gap-10 text-body-2">
          <div>Services:</div>
          <div v-if="_isEmpty(currentOrderItem.serviceOption)">-</div>
          <div v-else>
            {{
              currentOrderItem.serviceOption
                ?.map((x, i) => `${i + 1}. ${x.service.name}`)
                ?.join(' ')
            }}
          </div>
        </div>
        <div class="d-flex gap-5 text-body-2 flex-column">
          <div size="small" color="primary" class="mb-1 chip text-caption">
            Based on history
          </div>
          <div class="ml-2 d-flex justify-space-between">
            <div>This Item:</div>
            <div v-if="_isEmpty(historyEstimation)">-</div>
            <div v-else class="font-weight-semibold">
              {{
                $dayjs()
                  .add(historyEstimation![0].avg, 'day')
                  .format('DD.MM.YYYY')
              }}
              ({{ historyEstimation![0].avg }} d)
            </div>
          </div>
        </div>

        <div
          class="d-flex gap-5 text-body-2 flex-column rounded-lg"
          v-ripple
          @click="handleRealtimeEstimation"
        >
          <div
            :class="[
              'd-flex gap-10 align-center mb-1 realtime-label text-caption',
              { updatable: changed },
            ]"
          >
            <div size="small" color="primary" class="chip flex-1">
              Real-time estimation
            </div>

            <div v-if="changed" class="mr-3" style="line-height: 100%">
              Click to update
            </div>
            <div v-else class="mr-3" style="line-height: 100%">Updated</div>
          </div>

          <div class="ml-2 d-flex justify-space-between">
            <div>This Item:</div>

            <v-progress-circular
              v-if="pending"
              size="14"
              indeterminate
              width="3"
            />
            <div v-else-if="(realtimeEstimation ?? [])?.length < index + 1">
              -
            </div>
            <div v-else class="font-weight-semibold">
              {{ $dayjs(realtimeEstimation![index]).format('DD.MM.YYYY') }}
              ({{ $dayjs(realtimeEstimation![index]).diff($dayjs(), 'day') }} d)
            </div>
          </div>
          <div class="ml-2 d-flex justify-space-between">
            <div>All Item:</div>
            <v-progress-circular
              v-if="pending"
              size="14"
              indeterminate
              width="3"
            />
            <div v-else-if="_isEmpty(realtimeEstimation)">-</div>
            <div v-else class="font-weight-semibold">
              {{ $dayjs(allItemCollectionDate).format('DD.MM.YYYY') }}
              ({{ $dayjs(allItemCollectionDate).diff($dayjs(), 'day') }} d)
            </div>
          </div>
        </div>
      </div>
    </CHContainer>
  </div>
</template>

<script lang="ts" setup>
const { order, currentOrderItem, index } = usePOS();

const key = 'service-option/time-estimation/by-combination';
const { data: historyEstimation } = useCachedGetFetch<
  { avg: number; exptCompleteWithins: number[] }[]
>(key, key, {
  query: () => ({
    serviceOptionIds: JSON.stringify(currentOrderItem.value.serviceOptionIds),
  }),
  watch: [currentOrderItem],
});

const realtimeEstimation = ref<number[]>();

const pending = ref(false);
const changed = ref(false);

const handleRealtimeEstimation = async () => {
  pending.value = true;
  realtimeEstimation.value = await useGetFetch<number[]>(
    'staff-task/estimate-collection-date',
    {
      query: {
        order: {
          orderItem: order.value?.orderItem?.map(x => ({
            ...x,
            itemCategory: _pick(x?.itemCategory, ['id']),
            serviceOption: x.serviceOption?.map(y => ({ id: y.id })),
          })),
        },
      },
    }
  );
  pending.value = false;
  changed.value = false;
};

watch(
  () => order.value.orderItem,
  () => (changed.value = true),
  { deep: true }
);

const allItemCollectionDate = computed(() => _max(realtimeEstimation.value));
</script>

<style lang="scss" scoped>
.realtime-label {
  background-color: $light-green-color;
  color: $success-dark-color;
  border-radius: 150px;
}

.chip {
  background-color: $primary-light-color;
  color: $primary-color;
  border-radius: 150px;
  padding: 0 12px;
  height: 24px;
  display: flex;
  align-items: center;
  line-height: 100%;
}

.updatable {
  background-color: $warning-color;
  color: $warning-dark-color !important;
}
</style>
