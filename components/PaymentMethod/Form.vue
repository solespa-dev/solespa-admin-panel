<template>
  <CHCard>
    <CHForm :ch-key="pKey" h-fit-content>
      <template #footer-prepend>
        <div class="d-flex gap-8">
          <CHButtonConfirm
            v-if="form.id"
            @success="stack.pop"
            :deleteUrl="`payment-method/${form.id}`"
            button="Delete"
            button-color="error"
            button-variant="tonal"
          />
        </div>
      </template>

      <v-col cols="12" class="col">
        <CHInputText v-model="form.name" label="Payment Method Name" required />
      </v-col>
      <v-col cols="12" class="col">
        <CHInputSelect
          v-model="form.method"
          :options="purchaseMethodOptions"
          label="Method"
          required
        />
      </v-col>
      <v-col cols="12" class="col">
        <CHInputSwitch v-model="form.active" label="Active" hide-details />
      </v-col>
    </CHForm>
  </CHCard>
</template>
<script setup lang="ts">
import type { PaymentMethodDTO } from '@stealzone/shared';

const props = defineProps({ item: Object });

const stack = useStackState();

const pKey = 'payment-method';
const { form, setForm, reset } = useForm<PaymentMethodDTO>({
  key: pKey,
  url: pKey,
  defaultValue: { active: true },
  appearance: { header: { title: 'Payment Method' } },
});

watch(
  () => props.item,
  x => (x ? setForm(x) : reset()),
  { immediate: true }
);
</script>
