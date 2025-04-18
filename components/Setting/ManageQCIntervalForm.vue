<template>
  <CHCard>
    <CHForm :pKey h-fit-content>
      <v-col cols="12" class="col">
        <CHInputText
          v-model="form.value"
          label="Membership Fee"
          required
          number
        />
      </v-col>
    </CHForm>
  </CHCard>
</template>
<script setup lang="ts">
import type { ConfigurationQCIntervalDTO } from '@stealzone/shared';

const { qcInterval } = useSharedState();

const pKey = 'configuration/qc-interval/update';
const { form, setForm } = useForm<ConfigurationQCIntervalDTO>(
  pKey,
  pKey,
  {},
  { preferences: { mode: 'update', title: 'QC Interval' } }
);

watch(
  qcInterval,
  x => {
    if (x != null) setForm({ value: x?.value });
  },
  { immediate: true }
);
</script>
