<template>
  <CHCard>
    <CHForm :pKey h-fit-content>
      <v-col cols="12" class="col">
        <CHInputText
          v-model.number="form.value"
          label="Membership Fee"
          required
          number
        >
          <template #prepend-inner>
            <div class="mx-2 text-disabled">RM</div>
          </template>
        </CHInputText>
      </v-col>
    </CHForm>
  </CHCard>
</template>
<script setup lang="ts">
import type { ConfigurationMembershipPriceDTO } from '@stealzone/shared';

const { membershipPrice } = useSharedState();

const pKey = 'configuration/membership-price/update';

const { form, setForm } = useForm<ConfigurationMembershipPriceDTO>(
  pKey,
  pKey,
  {},
  { preferences: { mode: 'update', title: 'Membership Price' } }
);

watch(
  membershipPrice,
  x => {
    if (x != null) setForm({ value: _toNumber(x?.value) });
  },
  { immediate: true }
);
</script>
