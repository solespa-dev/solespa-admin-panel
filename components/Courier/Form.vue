<template>
  <CHCard>
    <CHForm :ch-key="pKey" h-fit-content>
      <template #footer-prepend>
        <CHButtonConfirm
          v-if="form.id"
          @success="stack.pop"
          :deleteUrl="`courier/${form.id}`"
          button="Delete"
          button-color="error"
          button-variant="tonal"
        />
      </template>

      <v-col cols="12" class="col">
        <CHInputText v-model="form.name" label="Name" required />
      </v-col>
      <v-col cols="12" class="col">
        <CHInputText
          v-model.number="form.price"
          label="Price (RM)"
          required
          number
          prefix="RM"
        />
      </v-col>

      <v-col cols="12" class="col">
        <CHInputSwitch v-model="form.active" label="Active" hide-details />
      </v-col>
    </CHForm>
  </CHCard>
</template>
<script setup lang="ts">
import type { CourierDTO } from '@stealzone/shared';

const props = defineProps({ item: Object });

const stack = useStackState();

const pKey = 'courier';
const { form, setForm, reset } = useForm<CourierDTO>({
  key: pKey,
  url: pKey,
  defaultValue: { active: true },
  appearance: { header: { title: 'Shipment Type' } },
});

watch(
  () => props.item,
  x => (x ? setForm(x) : reset()),
  { immediate: true }
);
</script>
