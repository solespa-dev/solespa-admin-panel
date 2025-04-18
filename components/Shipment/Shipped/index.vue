<template>
  <div class="d-flex flex-column h-100" style="overflow: hidden">
    <CHContainer class="d-flex flex-column gap-10 pb-0" v-if="!smAndDown">
      <div class="d-flex align-center justify-space-between w-100">
        <h3 class="font-weight-semibold">Shipped</h3>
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
      group-by="shippedAt"
      label="Shipped Date :"
      sort-direction="desc"
    >
      <template v-slot="{ item }">
        <CHContainer class="c-bar py-0">
          <ShipmentShippedBar :shipment="item" />
        </CHContainer>
      </template>
    </CoreDateGrouper>
  </div>
</template>
<script setup lang="ts">
import type { ShipmentDTO } from '@stealzone/shared';

const { smAndDown } = useMediaQuery();

const branch = useCookieState('branch');

const { pKey } = usePage('shipment/shipped');
const { data, refresh, search, page, limit } = useServerTable<ShipmentDTO>(
  pKey,
  pKey,
  { limit: 30 }
);
</script>
