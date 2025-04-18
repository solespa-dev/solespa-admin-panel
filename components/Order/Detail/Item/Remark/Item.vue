<template>
  <div class="d-flex justify-space-between gap-5">
    <div class="d-flex w-100">
      <div class="body-2 mr-3" style="min-width: 80px">
        <div>
          {{ $dayjs(props?.createdAt).format('DD.MM.YYYY') }}
        </div>
        <div>
          {{ $dayjs(props?.createdAt).format('hh:mm a') }}
        </div>
      </div>
      <div class="body-2 mr-3">:</div>
      <div class="w-100">
        <div class="d-flex justify-space-between w-100">
          <div class="body-2" style="font-weight: 700">
            {{ props?.staff?.name }}
          </div>

          <div class="body-2">{{ orderItem?.no }}</div>
        </div>
        <div class="body-2">
          {{ _trim(props?.remark) != '' ? props?.remark : '- Empty -' }}
        </div>
      </div>
    </div>
    <div v-if="!hideDelete && user?.id == props.staff?.id">
      <CHButtonConfirm title="Confirm Deletion" @confirm="handleDelete">
        <template #activator="{ props: activator }">
          <v-btn
            flat
            icon
            :color="white ? 'white' : 'grey'"
            size="32"
            v-bind="activator"
            variant="text"
          >
            <v-icon color="error" size="16">mdi-delete-outline</v-icon>
          </v-btn>
        </template>

        <div class="text-justify">
          Are you sure you want to delete this remark?
          <b>This action cannot be undone</b>.
        </div>
      </CHButtonConfirm>
    </div>
  </div>
</template>

<style lang="scss" scoped></style>
<script setup lang="ts">
import type { OrderItemDTO, StaffDTO } from '@stealzone/shared';

const props = defineProps({
  id: Number,
  createdAt: [String, Date],
  staff: Object as PropType<StaffDTO>,
  orderItem: Object as PropType<OrderItemDTO>,
  remark: String,
  hideDelete: { type: Boolean },
  white: Boolean,
});

const user = useUser();

const snackbar = useSnackbar();
const handleDelete = () => {
  useDeleteFetch(`/order-item-remark/${props.id}`, {
    onSuccess: () => snackbar.success('Remark Deleted'),
  });
};
</script>
