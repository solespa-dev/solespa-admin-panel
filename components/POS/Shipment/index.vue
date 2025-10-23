<template>
  <CHContainer
    :class="[
      'c-shipment flex-wrap',
      {
        'without-border-radius': props.existingOrder,
        'px-0': props.existingOrder,
      },
    ]"
    width-free
  >
    <div
      class="d-flex gap-10 text-body-2 font-weight-semibold align-center justify-space-between"
    >
      <div class="d-flex gap-10">
        <Icon
          name="material-symbols:local-shipping-outline-rounded"
          size="18"
          :class="{
            'text-primary': !_isEmpty(order.shipment.courier),
          }"
        ></Icon>
        <div class="d-flex gap-5">
          Shipment
          <div
            v-if="!expand && !_isEmpty(order.shipment.courier) && !address"
            class="text-error"
          >
            : No Address
          </div>
          <div
            v-else-if="!expand && !_isEmpty(order.shipment.courier) && address"
            class="text-truncate overflow-hidden"
            style="max-width: 100px"
          >
            : {{ address }}
          </div>
        </div>
      </div>
      <v-btn icon variant="text" size="24" @click="expand = !expand">
        <Icon
          name="material-symbols:keyboard-arrow-down-rounded"
          size="24"
          :class="[
            'arrow-down',
            {
              'arrow-down-active': expand,
            },
          ]"
        ></Icon>
      </v-btn>
    </div>
    <v-expand-transition>
      <div class="d-flex gap-15 align-center c-select-courier" v-if="expand">
        <div class="d-flex gap-10 align-center w-100">
          <CHInputSelect
            v-model="order.shipment.courier"
            placeholder="Type"
            :useOptions="useCourierOptions"
            clearable
            hide-details
            density="compact"
            class="select-courier"
          />
        </div>
        <v-expand-transition>
          <div
            class="d-flex justify-space-between w-100 align-center"
            v-if="order.shipment.courier"
          >
            <CHInputTextarea hide-details label="Address" v-model="address" />
          </div>
        </v-expand-transition>
      </div>
    </v-expand-transition>
  </CHContainer>
</template>

<script lang="ts" setup>
const props = defineProps({
  existingOrder: Boolean,
});

const emits = defineEmits(['changeAddress']);
const address = defineModel<string>('address', { default: null });

const { order } = usePOS();

watch(
  () => order.value?.customer?.person?.address?.shortAddress,
  x => {
    if (address.value == null) address.value = x;
  },
  { immediate: true }
);

const expand = ref(true);
</script>

<style lang="scss" scoped>
.c-shipment {
  display: flex;
  background-color: white;
  width: 100%;
  gap: 10px;
  flex-direction: column;
  border-bottom: 1px solid $grey-color;
  @media screen and (min-width: $sm) {
    flex-direction: column;
    align-items: unset;
  }
}
.c-select-courier {
  display: flex;
  flex-direction: column;
  .select-courier {
    width: 100%;
    @media screen and (min-width: $sm) {
      width: 200px;
    }
  }
}

.arrow-down {
  transition: transform 0.3s ease-in-out;
  transform: rotate(0deg);
}
.arrow-down-active {
  transform: rotate(180deg);
}
</style>
