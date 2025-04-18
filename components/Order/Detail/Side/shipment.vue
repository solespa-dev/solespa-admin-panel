<template>
  <CHCard :class="{ 'ml-4': !smAndDown }">
    <CHContainer :class="['c-shipment py-md-5 py-4 flex-wrap']">
      <div class="c-shipment-header">
        <div>Shipping</div>
      </div>
      <div class="d-flex gap-15 align-center c-select-courier">
        <div class="d-flex justify-space-between w-100 align-center">
          <div>
            <div class="title-4">Courier:</div>
            <div class="body-2">
              {{ order?.shipment?.courier?.name }}
              {{
                order?.shipment?.courierCompany?.name
                  ? `(${order?.shipment?.courierCompany?.name})`
                  : ''
              }}
            </div>
          </div>
        </div>
        <div class="d-flex justify-space-between w-100 align-center">
          <div>
            <div class="title-4">Address:</div>
            <div class="body-2">{{ order?.shipment?.address ?? '-' }}</div>
          </div>
        </div>
      </div>
    </CHContainer>
  </CHCard>
</template>

<script lang="ts" setup>
import type { OrderDTO } from '@stealzone/shared';

const props = defineProps({
  order: { type: Object as PropType<OrderDTO>, default: {} },
});

const emits = defineEmits(['changeAddress']);

const { smAndDown } = useMediaQuery();
</script>

<style lang="scss" scoped>
.c-shipment {
  display: flex;
  width: 100%;
  gap: 5px;
  flex-direction: column;

  // @media screen and (min-width: $sm) {
  //   flex-direction: row;
  //   align-items: center;
  // }
  @media screen and (min-width: $sm) {
    flex-direction: column;
    align-items: unset;
  }

  .c-shipment-header {
    @extend .subtitle-2;
    text-align: center;
    display: flex;
    align-items: center;
    gap: 18px;
    min-width: 80px;
  }
}
.c-select-courier {
  display: flex;
  flex-direction: column;
  @media screen and (min-width: $sm) {
    flex-direction: row;
  }
  .select-courier {
    width: 100%;
    @media screen and (min-width: $sm) {
      width: 280px;
    }
  }
}
</style>
