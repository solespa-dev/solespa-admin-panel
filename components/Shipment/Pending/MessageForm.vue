<template>
  <CHCard>
    <CHForm
      :pKey
      v-bind="props"
      custom-title="Shipment Message"
      button-text="Send"
      h-fit-content
    >
      <v-col cols="12" class="col body-2">
        <div>Hi {{ data?.order?.customer?.name }},</div>
        <br />
        <div>
          Your order <b>#{{ data?.order?.no }}</b> from
          <b>{{ data?.order?.branch?.name }}</b> is ready to lalamove to you.
        </div>
        <div>
          Are you available to receive for the time between
          <b>
            {{ form?.fromTime ?? '[From Time]' }} -
            {{ form?.toTime ?? '[To Time]' }}
            {{
              form?.date ? $dayjs(form?.date).format('DD/MM/YYYY') : '[Date]'
            }}
          </b>
          ?
        </div>
        <br />
        <div>Please confirm your details:</div>
        <div>{{ data?.order?.customer?.name }}</div>
        <div>{{ data?.order?.customer?.person.fullPhone }}</div>
        <div>{{ data?.address }}</div>
        <br />
        <div>
          Let me know if you want to reschedule the time or date for lalamove😁
        </div>
        <br />
      </v-col>
      <v-col cols="12" class="col">
        <CHInputDatePicker
          v-model="form.date"
          label="Assumed Date"
          required
          :min="$dayjs().format('YYYY-MM-DD')"
        />
      </v-col>
      <v-col cols="12" sm="6" class="col">
        <CHInputTimePicker v-model="form.fromTime" label="From Time" required />
      </v-col>
      <v-col cols="12" sm="6" class="col">
        <CHInputTimePicker v-model="form.toTime" label="To Time" required />
      </v-col>
    </CHForm>
  </CHCard>
</template>
<script setup lang="ts">
import type { ShipmentDTO, ShipmentMessageDTO } from '@stealzone/shared';

const props = defineProps({ item: Object, shipmentId: Number });

const dayjs = useDayjs();

const pKey = 'shipment/send-message';
const { form, setForm, reset, isUpdate } = useForm<ShipmentMessageDTO>({
  key: pKey,
  url: pKey,
  defaultValue: { date: dayjs().format('YYYY-MM-DD') },
  appearance: { header: { title: 'Lalamove Message', noTitlePrefix: true } },
});

watch(
  () => props.shipmentId,
  x => {
    setForm({
      shipmentId: x,
      date: dayjs().format('YYYY-MM-DD'),
    });
  },
  { immediate: true }
);

const { data } = useCachedGetFetch<ShipmentDTO>(
  () => `shipment/one/${props.shipmentId}`
);
</script>
