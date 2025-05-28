<template>
  <CHCard>
    <CHForm :ch-key="pKey" h-fit-content>
      <v-col cols="12" class="col">
        <CHInputText
          v-model.number="form.refundedAmount"
          label="Amount"
          required
          number
        />
      </v-col>
      <v-col cols="12" class="col">
        <CHInputText v-model="form.refundedRemark" label="Reason" />
      </v-col>
    </CHForm>
  </CHCard>
</template>
<script setup lang="ts">
import type { RefundOrderDTO, OrderDTO } from '@stealzone/shared';

const props = defineProps({ item: Object as PropType<OrderDTO> });

const pKey = 'order/refund';
const { form, setForm, isUpdate } = useForm<RefundOrderDTO>({
  key: pKey,
  url: pKey,
  appearance: { header: { title: 'Order Refund', noTitlePrefix: true } },
});

watch(
  () => props.item,
  x => {
    if (x) {
      setForm({
        id: x.id,
        refundedAmount: x.refundedAmount,
        refundedRemark: x.refundedRemark,
      });
    }
  },
  { immediate: true }
);
</script>
