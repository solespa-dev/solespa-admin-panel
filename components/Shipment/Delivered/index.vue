<template>
  <CoreDataBaseProviderPagination
    :useModel="useShipmentDeliveredModel"
    :target="{ order: { branch: { id: branch.id } } }"
    :fixedLimit="-1"
  >
    <template v-slot="{ item, iterator, refresh, search }">
      <div class="d-flex flex-column h-100" style="overflow: hidden">
        <CHContainer class="d-flex justify-space-between" v-if="!smAndDown">
          <div class="title-3">Delivered</div>
          <CHButton
            icon="mdi-refresh"
            color="success"
            size="small"
            @click="refresh"
            width="30px"
          />
        </CHContainer>
        <CHContainer class="d-flex align-center gap-10 my-4">
          <CHInputText
            prepend-inner-icon="mdi-magnify"
            placeholder="Search"
            @update:model-value="(x: string) => search(x)"
            hide-details
          />
          <CHButton
            icon="mdi-refresh"
            color="success"
            @click="refresh"
            width="30px"
            v-if="smAndDown"
          />
        </CHContainer>
        <CoreDateGrouper
          :items="item.items"
          group-by="createdAt"
          label="Order Date :"
        >
          <template v-slot="{ item }">
            <CHContainer class="c-bar">
              <ShipmentDeliveredBar :shipment="item" />
            </CHContainer>
          </template>
        </CoreDateGrouper>
      </div>
    </template>
  </CoreDataBaseProviderPagination>
</template>
<script setup lang="ts">
import { useDisplay } from 'vuetify/lib/framework.mjs';
const { smAndDown } = useDisplay();

const branch = useCookieState('branch');
</script>
