<template>
  <CHDialog text="Adjust" width="650" color="warning">
    <template #activator="{ props: activator }">
      <v-list-item v-bind="activator">
        <div class="d-flex align-center">
          <v-icon class="mr-3" size="18">mdi-calendar-edit-outline</v-icon>
          <div class="body-1 text-no-wrap">Adjust Date</div>
        </div>
      </v-list-item>
    </template>
    <OrderDetailItemAdjustDateForm
      :item="{ id: props.item?.id, date: startFrom }"
      :serviceOption="props.item?.serviceOption"
    />
  </CHDialog>
</template>

<style lang="scss" scoped></style>

<script setup lang="ts">
import type { OrderItemDTO } from '@stealzone/shared';

const props = defineProps({ item: Object as PropType<OrderItemDTO> });

const dayjs = useDayjs();

const startFrom = computed(() => {
  return _maxBy(props.item?.staffTask, x =>
    x.startFrom ? dayjs(x.startFrom).valueOf() : 0
  )?.startFrom;
});
</script>
