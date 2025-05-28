<template>
  <div class="d-flex gap-15 align-center">
    <div class="c-on-hold-code-bar">
      <div class="c-identity">
        <div class="title-3">#{{ props.shipment?.order?.no }}</div>
        <div class="body-2">
          {{ props.shipment?.courier?.name }}
        </div>
      </div>

      <div class="body-2 mt-2 d-flex flex-wrap" style="gap: 5px 12px">
        <span>{{ props.shipment?.order?.customer?.name }}</span>
        <span>
          {{ props.shipment?.order?.customer?.person?.countryCode
          }}{{ props.shipment?.order?.customer?.person?.phone }}</span
        >
        <span>{{ props.shipment?.order?.customer?.person?.email }}</span>
      </div>
      <div class="mt-2 body-2">
        {{ props.shipment?.address }}
      </div>

      <!-- <div class="body-2 mt-2">
        {{ props.shipment?.order?.orderItem?.map((x) => `${x.no} - ${x.itemCategory?.name}`).join(", ") }}
      </div> -->
      <div class="mt-4">
        <div class="d-flex gap-8 mb-1 flex-column">
          <div class="d-flex gap-8 align-center">
            <CHInputAutocomplete
              bg-color="white"
              hide-details
              placeholder="Courier"
              :useOptions="useCourierCompanyOptions"
              v-model="courierCompany"
              density="comfortable"
            />
            <CHDialog
              button="Message"
              button-icon="mdi-message-fast-outline"
              button-style="height: 48px"
            >
              <ShipmentPendingMessageForm :shipment-id="props.shipment?.id" />
            </CHDialog>
          </div>
          <div class="d-flex gap-8 align-center">
            <CHInputText
              bg-color="white"
              hide-details
              placeholder="Tracking No"
              v-model="trackingNo"
              density="comfortable"
            />

            <CHButton
              @click="
                $router.push(
                  `/order/${props.shipment?.order?.id}#${props.shipment?.order?.no}`
                )
              "
              text="Order"
              style="height: 48px"
            >
              <Icon
                name="material-symbols:open-in-browser-rounded"
                color="white"
                size="16"
                class="mr-2"
              />
              Order
            </CHButton>
          </div>
          <CHButtonConfirm
            :disabled="_isEmpty(trackingNo) || _isEmpty(courierCompany)"
            icon="mdi-package-check"
            button="Update"
            title="Confirm Tracking No."
            @confirm="handleUpdateTrackingNo"
          >
            <div class="text-justify mb-2">
              Are you sure you want to update tracking no?
            </div>
            <div class="mb-1">Courier: {{ props.shipment?.courier?.name }}</div>
            <div>
              Tracking No: <b>{{ trackingNo }}</b>
            </div>
          </CHButtonConfirm>
        </div>
        <div class="d-flex justify-center pt-1">
          <div class="body-2 text-success" v-if="props.shipment?.messageSentAt">
            Message Sent
          </div>
          <div class="body-2" v-else>Message Not Sent</div>
        </div>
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

.text-success {
  color: $success-color;
  font-weight: 500;
  letter-spacing: 1px;
}
</style>
<script setup lang="ts">
import type { ShipmentDTO } from '@stealzone/shared';

const props = defineProps({
  shipment: Object as PropType<ShipmentDTO>,
  readOnly: Boolean,
});
const snackbar = useSnackbar();

const trackingNo = ref();
const courierCompany = ref();

const stack = useStackState();

const handleUpdateTrackingNo = async () => {
  await usePatchFetch<ShipmentDTO>(`shipment/ship/${props.shipment?.id}`, {
    body: {
      trackingNo: trackingNo.value,
      courierCompany: courierCompany.value,
    },
  });
  snackbar.success('Tracking No Updated');
  stack.pop();
};
</script>
