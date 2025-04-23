<template>
  <div class="d-flex flex-column h-100 overflow-hidden">
    <CHContainer class="d-flex flex-column gap-10 pb-0" v-if="!smAndDown">
      <div class="d-flex align-center justify-space-between w-100">
        <h3 class="font-weight-semibold">Pending Quality Check</h3>
        <CHButton color="success" size="small" @click="refresh" icon>
          <Icon name="material-symbols:refresh-rounded" size="18"></Icon>
        </CHButton>
      </div>
    </CHContainer>
    <CHContainer>
      <CHInputSearch
        v-model="search"
        :defaultSearchBy="{ value: 'order.no' }"
      />
    </CHContainer>
    <CoreDateGrouper
      :items="data?.items"
      group-by="lastTouchedUpAt"
      label="QC Due Date :"
      :transform="transform"
    >
      <template v-slot="{ item }">
        <CHContainer class="c-bar py-0">
          <PendingListReadyBar :item="item">
            <PendingListReadyCard :item="item" />
          </PendingListReadyBar>
        </CHContainer>
      </template>
    </CoreDateGrouper>
  </div>
</template>
<script lang="ts" setup>
import type { OrderItemDTO } from '@stealzone/shared';

const { qcInterval } = useSharedState();
const dayjs = useDayjs();

const { smAndDown } = useMediaQuery();

const branch = useBranchConfig();

const { pKey } = usePage('order-item/ready-to-qc');
const { data, refresh, search, page, limit } = useServerTable<OrderItemDTO>(
  pKey,
  pKey,
  { limit: -1 }
);

const transform = (x: any) => {
  return dayjs(x).add(qcInterval.value?.value ?? 0, 'hour');
};
</script>
