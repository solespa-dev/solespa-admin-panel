<template>
  <CHDialog width="600">
    <template #activator="{ props: activator }">
      <div v-bind="activator" v-ripple class="c-event-content">
        <div class="d-flex align-center gap-8">
          <div class="title-4">Block Time</div>
        </div>
      </div>
    </template>
    <StaffTaskBlockTimeForm :defaultValue="{ staff: event?.staff }" />
  </CHDialog>
</template>
<style lang="scss" scoped>
.c-event-content {
  display: flex;
  align-items: center;
  height: 100%;
  padding: 1px 10px;
  cursor: pointer;
  gap: 6px;
  justify-content: space-between;
  border-radius: $xsallest-border-radius;
  border: 1px solid black;
  background-color: $grey-dark-color;
}
</style>
<script setup lang="ts">
import type { StaffDTO } from '@stealzone/shared';
import type { Dayjs } from 'dayjs';

const props = defineProps({
  event: Object,
  staffOptions: Array,
  date: Object as PropType<Dayjs>,
});
const dayjs = useDayjs();
</script>
