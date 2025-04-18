<template>
  <div class="d-flex gap-15 align-center">
    <div class="c-on-hold-code-bar">
      <div class="c-identity">
        <div class="title-3">#{{ props.shipment?.order?.no }}</div>
        <div class="body-2">
          {{ props.shipment?.courier?.name }} ({{
            props.shipment?.courierCompany?.name
          }})
        </div>
      </div>

      <div class="body-2 mt-2 d-flex flex-wrap" style="gap: 5px 12px">
        <span>{{ props.shipment?.order?.customer?.name }}</span>
        <span>
          {{ props.shipment?.order?.customer?.person?.countryCode
          }}{{ props.shipment?.order?.customer?.person?.phone }} </span
        ><span>{{ props.shipment?.order?.customer?.person?.email }}</span>
      </div>

      <div class="body-2 mt-2">
        {{ props.shipment?.address }}
      </div>

      <b class="d-flex gap-8 body-2 align-center mt-4">
        <b>Tracking No.</b>

        {{ props.shipment?.trackingNo }}
      </b>
    </div>
  </div>
  <!-- <CHButtonDialog>
    <template #activator="activator"> </template>
    <CorePromptConfirmation title="Confirm Delivered" @confirm="handleUpdateStatusDelivered">
      <div class="text-justify mb-2">Are you sure you want to update status to delivered?</div>
      <div class="mb-1">Courier: {{ props.shipment?.courier?.name }}</div>

      <div>
        Tracking No: <b>{{ props.shipment?.trackingNo }}</b>
      </div>
    </CorePromptConfirmation>
  </CHButtonDialog> -->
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
import type { ShipmentDTO } from '@stealzone/shared';

const props = defineProps({
  shipment: Object as PropType<ShipmentDTO>,
  readOnly: Boolean,
});
// const snackbar = useSnackbar();

// const trackingNo = ref();

// const handleUpdateStatusDelivered = async () => {
//   await usePatchFetch(`shipment/delivered/${props.shipment?.id}`);
//   snackbar.value = { message: 'Parcel Delivered', status: 'success' };
//   popActiveQueue('dialog');
// };
</script>
