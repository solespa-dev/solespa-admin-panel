<template>
  <div class="d-flex flex-column h-100 overflow-hidden">
    <CHContainer class="d-flex flex-column gap-10 pb-0" v-if="!smAndDown">
      <div class="d-flex align-center justify-space-between w-100">
        <div class="d-flex gap-10 align-center">
          <h3 class="font-weight-semibold">Pending Quality Check</h3>
          <div class="text-caption">(Total: {{ data?.totalItems }})</div>
        </div>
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
          <PendingListReadyBar :item @click="handleOpenCard(item)">
          </PendingListReadyBar>
        </CHContainer>
      </template>
    </CoreDateGrouper>
  </div>

  <CHDialog :width="1000" v-model="cardDialogOpen">
    <PendingListReadyCard v-if="selected" :item="selected" />
  </CHDialog>
</template>
<script lang="ts" setup>
import type { OrderItemDTO } from '@stealzone/shared';

const { qcInterval } = useSharedState();
const dayjs = useDayjs();

const { smAndDown } = useMediaQuery();

const branch = useBranchConfig();

const { pKey } = usePage({ key: 'order-item/ready-to-qc' });
const { data, refresh, search, page, limit } = useTable<OrderItemDTO>(pKey, {
  limit: -1,
});

const transform = (x: any) => {
  return dayjs(x).add(qcInterval.value?.value ?? 0, 'hour');
};

const selected = ref<any>();
const cardDialogOpen = ref(false);
watch(cardDialogOpen, val => {
  if (!val) selected.value = null;
});

const handleOpenCard = (item: any) => {
  selected.value = item;
  cardDialogOpen.value = true;
};
</script>
