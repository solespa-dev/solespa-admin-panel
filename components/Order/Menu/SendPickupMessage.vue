<template>
  <CHButtonConfirm
    v-if="props.order?.canceledAt == null"
    title="Confirm Send Pickup Message"
    @confirm="handleSendPickupMessage"
    :loading
  >
    <template #activator="{ props: activator }">
      <v-list-item v-bind="activator">
        <div class="d-flex align-center">
          <v-icon class="mr-3" size="18">mdi-message-badge-outline</v-icon>
          <div class="body-1">Send Pickup Message</div>
        </div>
      </v-list-item>
    </template>
    <div class="text-justify">
      Are you sure you want to send the pickup message?
    </div>
  </CHButtonConfirm>
</template>

<style lang="scss" scoped></style>

<script setup lang="ts">
import type { OrderDTO } from '@stealzone/shared';

const props = defineProps({ order: Object as PropType<OrderDTO> });

const stack = useStackState();
const snackbar = useSnackbar()

const loading = ref(false);

const handleSendPickupMessage = async () => {
  loading.value = true;
  await usePostFetch(`/order/send-pickup-message/${props.order?.id}`, {
    onSuccess: () => {
      snackbar.success('Pickup message sent!');
      stack.pop()
    },
  });
  loading.value = false;
};
</script>
