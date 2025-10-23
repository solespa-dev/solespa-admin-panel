<template>
  <CHCard>
    <CHForm :ch-key="pKey" h-fit-content>
      <v-col cols="12" class="col">
        <CHInputText
          v-model="form.expressFee1"
          label="Express Fee 1"
          prefix="RM"
          required
          number
        />
      </v-col>
      <v-col cols="12" class="col">
        <CHInputText
          v-model="form.expressFee2"
          label="Express Fee 2"
          prefix="RM"
          required
          number
        />
      </v-col>
    </CHForm>
  </CHCard>
</template>
<script setup lang="ts">
import type { ConfigurationExpressFeeDTO } from '@stealzone/shared';

const ref = useRefreshState('configuration/express-price');
const { data: expressFees } = useCachedGetFetch<ConfigurationExpressFeeDTO>(
  '/configuration/express-price',
  { watch: [ref.state] }
);

const { expressPrices } = useSharedState();

const pKey = 'configuration/express-price/update';
const { form, setForm } = useForm<ConfigurationExpressFeeDTO>({
  key: pKey,
  url: pKey,
  mode: 'update',
  appearance: { header: { title: 'Express Fee' } },
});

watch(
  expressPrices,
  x => {
    if (x != null) setForm(x);
  },
  { immediate: true }
);
</script>
