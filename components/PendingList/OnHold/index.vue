<template>
  <div class="d-flex flex-column h-100" style="overflow: hidden">
    <CHContainer class="d-flex flex-column gap-10 pb-0" v-if="!smAndDown">
      <div class="d-flex align-center justify-space-between w-100">
        <div class="d-flex gap-10 align-center">
          <h3 class="font-weight-semibold">On Hold</h3>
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
        placeholder="Search (Released)"
      />
    </CHContainer>
    <CoreDateGrouper
      :items="data?.items"
      group-by="createdAt"
      label="Order Date"
    >
      <template v-slot="{ item }">
        <CHContainer class="c-bar pl-lg-4 pl-2 py-0">
          <PendingListOnHoldBar :onHold="item">
            <PendingListOnHoldForm :item="item" />
          </PendingListOnHoldBar>
        </CHContainer>
      </template>
    </CoreDateGrouper>
  </div>
</template>
<script setup lang="ts">
import type { OnHoldDTO } from '@stealzone/shared';

const { smAndDown } = useMediaQuery();

const branch = useBranchConfig();

const { pKey } = usePage({ key: 'on-hold' });
const { data, refresh, search, page, limit } = useTable<OnHoldDTO>(pKey, {
  limit: -1,
});
</script>
