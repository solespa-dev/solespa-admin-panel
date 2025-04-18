<template>
  <div :target="{ order: { branch: { id: branch.id } } }" :fixedLimit="-1">
    <div class="d-flex flex-column h-100" style="overflow: hidden">
      <CHContainer class="d-flex flex-column gap-10 pb-0" v-if="!smAndDown">
        <div class="d-flex align-center justify-space-between w-100">
          <h3 class="font-weight-semibold">Pending Ship</h3>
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
        group-by="order.readyForCollectAt"
        label="Completion Date :"
      >
        <template v-slot="{ item }">
          <CHContainer class="c-bar py-0">
            <ShipmentPendingBar :shipment="item">
              <PendingListOnHoldForm :item="item" />
            </ShipmentPendingBar>
          </CHContainer>
        </template>
      </CoreDateGrouper>
    </div>
  </div>
</template>
<script setup lang="ts">
import type { ShipmentDTO } from '@stealzone/shared';

const { smAndDown } = useMediaQuery();

const branch = useCookieState('branch');

const { pKey } = usePage('shipment/pending');
const { data, refresh, search, page, limit } = useServerTable<ShipmentDTO>(
  pKey,
  pKey,
  { limit: 30 }
);
</script>
