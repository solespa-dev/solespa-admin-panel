<template>
  <CHDialog v-if="dayjs().diff(dayjs(pickupDate), 'day') <= 60">
    <template #activator="{ props: activator }">
      <v-list-item v-bind="activator">
        <div class="d-flex align-center">
          <v-icon class="mr-3" size="18" color="error">mdi-cash-refund</v-icon>
          <div class="body-1" :style="{ color: '#F44336' }">Refund</div>
        </div>
      </v-list-item>
    </template>
    <OrderFormRefund :item="props.order" />
  </CHDialog>
</template>

<style lang="scss" scoped></style>

<script setup lang="ts">
import type { OrderDTO } from '@stealzone/shared';

const props = defineProps({ order: Object as PropType<OrderDTO> });

const dayjs = useDayjs();
const pickupDate = computed(
  () =>
    _maxBy(props.order?.orderItem, x => dayjs(x?.pickedUpAt).valueOf())
      ?.pickedUpAt
);
</script>
