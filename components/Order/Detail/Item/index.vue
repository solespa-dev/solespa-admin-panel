<template>
  <div class="c-order-detail-item">
    <CHContainer class="item-label pl-0 pb-0">
      <v-btn
        icon
        @click="$emit('back')"
        flat
        size="x-small"
        class="ml-2 mr-1"
        v-if="smAndDown"
        variant="text"
      >
        <v-icon size="24">mdi-chevron-left</v-icon>
      </v-btn>
      <div class="mr-3">
        Item #{{ (props.index ?? 0) + 1 }} {{ props.item?.itemCategory?.name }}
      </div>
      <v-divider color="black" style="opacity: 1"></v-divider>
      <v-menu
        :close-on-content-click="false"
        :persistent="isDialogOpen"
        style="z-index: 100 !important"
      >
        <template v-slot:activator="{ props: activator }">
          <v-btn
            class="ml-1"
            flat
            icon
            size="28"
            v-bind="activator"
            variant="text"
          >
            <v-icon size="20">mdi-cog</v-icon>
          </v-btn>
        </template>
        <v-list class="c-menu" :elevation="4" density="compact">
          <OrderDetailItemMenuAdjustDate :item="props.item" />
          <OrderDetailItemMenuReturn
            :order="props.order"
            :item="props.item"
            v-if="props.item.pickedUpAt"
          />
        </v-list>
      </v-menu>
    </CHContainer>
    <div class="h-100" style="overflow: auto">
      <CHContainer
        :class="['order-detail-item-body pt-0', { 'pl-0': !smAndDown }]"
      >
        <OrderDetailItemInfo
          :item="props.item"
          :order="props.order"
          :staffOptions="props.staffOptions"
        />
        <OrderDetailItemProgress
          class="mb-3"
          style="min-width: 100%"
          :item
          :order
        />

        <div class="title-4 mb-2">Before:</div>
        <div class="w-100 overflow-hidden">
          <div
            class="text-disabled text-body-2"
            v-if="_isEmpty(props.item?.imageBeforeKeys)"
          >
            Empty
          </div>
          <div class="d-flex overflow-x-auto gap-10" v-else>
            <div
              v-for="image in props.item?.imageBeforeKeys"
              style="min-width: 160px"
              class="rounded-lg overflow-hidden"
              :key="image"
            >
              <CoreImage :image :images="props.item?.imageBeforeKeys" />
            </div>
          </div>
        </div>
      </CHContainer>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { OrderItemDTO, OrderDTO } from '@stealzone/shared';

const props = defineProps({
  index: Number,
  item: { type: Object as PropType<OrderItemDTO>, default: [] },
  order: { type: Object as PropType<OrderDTO> },
  staffOptions: { type: Array },
});

const { smAndDown } = useMediaQuery();

// const dialogStates = useRegStates('dialog');
// const isDialogOpen = computed(() => !_isEmpty(dialogStates.activeQueue.value));

const isDialogOpen = true;
</script>

<style lang="scss" scoped>
.c-order-detail-item {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  gap: 10px;
  flex: 1;
  .item-label {
    @extend .title-3;
    display: flex;
    align-items: center;
    white-space: nowrap;
  }
  .order-detail-item-body {
    display: flex;
    flex-direction: column;
    height: fit-content;
    width: 100%;
  }
}
</style>
