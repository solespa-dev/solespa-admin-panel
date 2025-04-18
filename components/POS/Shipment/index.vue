<template>
  <CHContainer
    :class="[
      'c-shipment py-md-5 py-4  flex-wrap',
      {
        'without-border-radius': props.existingOrder,
        'px-0': props.existingOrder,
      },
    ]"
    width-free
  >
    <div class="c-shipment-header">
      <div>Shipping</div>
    </div>
    <div class="d-flex gap-15 align-center c-select-courier">
      <CHInputSelect
        v-model="order.shipment.courier"
        placeholder="Type"
        :useOptions="useCourierOptions"
        clearable
        hide-details
        density="compact"
        class="select-courier"
      />
      <div class="d-flex justify-space-between w-100 align-center">
        <div>
          <div class="title-4">Address:</div>
          <div class="body-2">
            {{ address && order.shipment.courier ? address : '-' }}
          </div>
        </div>
        <CHButton
          :disabled="!order.shipment.courier || !order.customer"
          @click="emits('changeAddress')"
        >
          Change
        </CHButton>
      </div>
    </div>
  </CHContainer>
</template>

<script lang="ts" setup>
const props = defineProps({
  existingOrder: Boolean,
});

const emits = defineEmits(['changeAddress']);
const address = defineModel<string>('address', { default: null });

const { order } = usePOS();
</script>

<style lang="scss" scoped>
.c-shipment {
  display: flex;
  background-color: white;
  border-radius: 25px;
  width: 100%;
  gap: 10px;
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
