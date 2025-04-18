<template>
  <CHButtonConfirm
    v-if="
      props.order?.canceledAt == null && props.order?.isNotCompletedQc != null
    "
    title="Confirm Cancel Order"
    @confirm="handleCancel"
    :loading
  >
    <template #activator="{ props: activator }">
      <v-list-item v-bind="activator">
        <div class="d-flex align-center">
          <v-icon class="mr-3" size="18" color="error">mdi-cancel</v-icon>
          <div class="body-1" :style="{ color: '#F44336' }">Cancel Order</div>
        </div>
      </v-list-item>
    </template>

    <div class="text-justify">
      Are you sure you want to cancel this order?
      <b>This action cannot be undone</b>.
    </div>
  </CHButtonConfirm>
</template>

<style lang="scss" scoped></style>

<script setup lang="ts">
import type { OrderDTO } from '@stealzone/shared';

const props = defineProps({ order: Object as PropType<OrderDTO> });

const stack = useStackState();
const snackbar = useSnackbar();

const loading = ref(false);

const handleCancel = () => {
  loading.value = true;
  usePatchFetch(`/order/cancel/${props.order?.id}`, {
    onSuccess: () => {
      stack.pop();
      snackbar.success('Order canceled!');
    },
  });
  loading.value = false;
};
</script>
