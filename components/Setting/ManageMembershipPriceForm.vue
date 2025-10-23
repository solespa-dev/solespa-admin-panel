<template>
  <CHCard>
    <CHForm :ch-key="pKey" h-fit-content>
      <v-col cols="12" class="col">
        <CHInputText
          v-model="form.value"
          label="Membership Fee"
          prefix="RM"
          required
          number
        />
      </v-col>
    </CHForm>
  </CHCard>
</template>
<script setup lang="ts">
import type { ConfigurationMembershipPriceDTO } from '@stealzone/shared';

const { membershipPrice } = useSharedState();

const pKey = 'configuration/membership-price/update';

const { form, setForm } = useForm<ConfigurationMembershipPriceDTO>({
  key: pKey,
  url: pKey,
  appearance: { header: { title: 'Membership Price' } },
  mode: 'update',
});

watch(
  membershipPrice,
  x => {
    if (x != null) setForm({ value: _toNumber(x?.value) });
  },
  { immediate: true }
);
</script>
