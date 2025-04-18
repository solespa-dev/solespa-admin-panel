<template>
  <div class="d-flex gap-15 align-center">
    <div class="c-on-hold-code-bar">
      <div class="c-identity">
        <div class="title-3">#{{ props.shipment?.order?.no }}</div>
        <div class="body-2">{{ props.shipment?.courier?.name }} ({{ props.shipment?.courierCompany?.name }})</div>
      </div>

      <div class="body-2 mt-2">
        {{ props.shipment?.address }}
      </div>

      <div class="d-flex gap-8 body-2 align-center mt-2">
        <div>Tracking No.</div>

        {{ props.shipment?.trackingNo }}
      </div>

      <div class="body-2 mt-2">
        {{ props.shipment?.order?.orderItem?.map((x) => `${x.no} - ${x.itemCategory?.name}`).join(", ") }}
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.c-on-hold-code-bar {
  background-color: $grey-color;
  border-radius: $secondary-border-radius;
  padding: 18px 24px;
  width: 100%;
  min-height: 60px;
  .c-identity {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 15px;
  }
}
</style>
<script setup lang="ts">
const props = defineProps({ shipment: Object as PropType<Shipment>, readOnly: Boolean });
const snackbar = useSnackbar();

const trackingNo = ref();

const handleUpdateTrackingNo = async () => {
  await usePatchFetch(`shipment/ship/${props.shipment?.id}`, { trackingNo: trackingNo.value });
  snackbar.value = { message: "Tracking No Updated", status: "success" };
  popActiveQueue("dialog");
};
</script>
