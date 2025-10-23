<template>
  <CHCard>
    <CHForm :ch-key="pKey" h-fit-content>
      <v-col cols="12" class="col">
        <CHInputDuration
          v-model.number="form.value"
          label="QC Interval"
          required
          number
          default-unit="hour"
          :unit-accepts="['hour', 'day', 'week', 'month']"
        />
      </v-col>
    </CHForm>
  </CHCard>
</template>
<script setup lang="ts">
import type { ConfigurationQCIntervalDTO } from '@stealzone/shared';

const { qcInterval } = useSharedState();

const pKey = 'configuration/qc-interval/update';
const { form, setForm } = useForm<ConfigurationQCIntervalDTO>({
  key: pKey,
  url: pKey,
  appearance: { header: { title: 'QC Interval' } },
  mode: 'update',
});

watch(
  qcInterval,
  x => {
    if (x != null) setForm({ value: x?.value });
  },
  { immediate: true }
);
</script>
