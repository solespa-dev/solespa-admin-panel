<template>
  <div class="d-flex flex-column h-100" style="overflow: hidden">
    <CHContainer class="d-flex flex-column gap-10 pb-0" v-if="!smAndDown">
      <div class="d-flex align-center justify-space-between w-100">
        <h3 class="font-weight-semibold">On Hold</h3>
        <CHButton color="success" size="small" @click="refresh" icon>
          <Icon name="material-symbols:refresh-rounded" size="18"></Icon>
        </CHButton>
      </div>
    </CHContainer>
    <CHContainer>
      <CHInputSearch v-model="search" />
    </CHContainer>
    <CoreDateGrouper
      :items="data?.items"
      group-by="createdAt"
      label="Order Date :"
    >
      <template v-slot="{ item }">
        <CHContainer class="c-bar pl-lg-4 pl-2 py-0">
          <PendingListOnHoldBar :onHold="item">
            <PendingListOnHoldForm :item="item" />
          </PendingListOnHoldBar>
        </CHContainer>
      </template>
    </CoreDateGrouper>
    <!-- <CoreDataListPagination
          class="h-100"
          :page="iterator.page.value"
          :itemsPerPage="iterator.itemsPerPage.value"
          :length="item.length.value"
          :items="item.items"
          :loading="item.loading"
          @optionChanged="item.optionChanged"
        >
          <div class="d-flex flex-column gap-12">
            <CHContainer v-for="(onHold, i) in item.items" class="c-bar pb-4">
              <PendingListOnHoldBar :onHold="onHold">
                <PendingListOnHoldForm :item="onHold" />
              </PendingListOnHoldBar>
            </CHContainer>
          </div>
        </CoreDataListPagination> -->
  </div>
</template>
<script setup lang="ts">
import type { OnHoldDTO } from '@stealzone/shared';

const { smAndDown } = useMediaQuery();

const branch = useCookieState('branch');

const { pKey } = usePage('on-hold');
const { data, refresh, search, page, limit } = useServerTable<OnHoldDTO>(
  pKey,
  pKey,
  { limit: -1 }
);
</script>
