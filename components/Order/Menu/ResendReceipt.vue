<template>
  <CHButtonConfirm
    v-if="props.order?.canceledAt == null"
    title="Confirm Resend Receipt"
    @confirm="handleResendReceipt"
    :loading
  >
    <template #activator="{ props: activator }">
      <v-list-item v-bind="activator">
        <div class="d-flex align-center">
          <v-icon class="mr-3" size="18" color="error"
            >mdi-receipt-text-send-outline</v-icon
          >
          <div class="body-1" :style="{ color: '#F44336' }">Resend Receipt</div>
        </div>
      </v-list-item>
    </template>
    <div class="text-justify">
      Are you sure you want to resend the receipt?
      <b>This action cannot be undone</b>.
    </div>
  </CHButtonConfirm>
</template>

<style lang="scss" scoped></style>

<script setup lang="ts">
import type { OrderDTO } from '@stealzone/shared';

const props = defineProps({ order: Object as PropType<OrderDTO> });

const loading = ref(false);

const stack = useStackState();

const handleResendReceipt = async () => {
  loading.value = true;
  await usePostFetch(`/order/resend-receipt/${props.order?.id}`, {
    onSuccess: () => stack.pop(),
  });
  loading.value = false;
};
</script>
