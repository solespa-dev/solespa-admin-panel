<template>
  <div class="d-flex flex-column h-100" style="overflow: hidden">
    <CHContainer class="d-flex flex-column gap-10 pb-0" v-if="!smAndDown">
      <div class="d-flex align-center justify-space-between w-100">
        <div class="d-flex gap-10 align-center">
          <h3 class="font-weight-semibold">Pending Touch Up</h3>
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
        :defaultSearchBy="{ value: 'orderItem.order.no' }"
      />
    </CHContainer>
    <CoreDateGrouper
      :items="data?.items"
      group-by="touchUpDueDate"
      label="Touch Up Due Date :"
    >
      <template v-slot="{ item }">
        <CHContainer class="c-bar py-0">
          <PendingListReadyBar :staffTask="item" isReadyToComplete>
            <PendingListReadyCard
              :item="item.orderItem"
              :staffTaskId="item.id"
              isReadyToComplete
            />
          </PendingListReadyBar>
        </CHContainer>
      </template>
    </CoreDateGrouper>
  </div>
</template>
<script lang="ts" setup>
import type { StaffTaskDTO } from '@stealzone/shared';

const { smAndDown } = useMediaQuery();

const branch = useBranchConfig();

const { pKey } = usePage({ key: 'staff-task/ready-to-touch-up' });
const { data, refresh, search, page, limit } = useTable<StaffTaskDTO>(pKey, {
  limit: -1,
});
</script>
