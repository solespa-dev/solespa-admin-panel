<template>
  <CHCard class="order h-100">
    <CHContainer class="d-flex justify-space-between pb-1">
      <v-btn icon @click="$router.back()" flat size="x-small" variant="text">
        <Icon size="28" name="material-symbols:chevron-left-rounded"></Icon>
      </v-btn>
      <div class="d-flex gap-8">
        <v-btn
          flat
          icon
          size="x-small"
          @click="emits('refresh')"
          variant="text"
        >
          <Icon size="22" name="material-symbols:refresh-rounded" />
        </v-btn>
        <v-menu
          :close-on-content-click="false"
          style="z-index: 1000 !important"
        >
          <template v-slot:activator="{ props: attr }">
            <v-btn flat icon size="x-small" v-bind="attr" variant="text">
              <Icon size="22" name="material-symbols:more-vert" />
            </v-btn>
          </template>
          <v-list class="c-menu" :elevation="4" density="compact">
            <v-list-item
              @click="emits('copyQrCodeLink')"
              v-if="order?.canceledAt == null"
            >
              <div class="d-flex align-center">
                <v-icon class="mr-3" size="18">mdi-qrcode</v-icon>
                <div class="body-1">Copy Qr Link</div>
              </div>
            </v-list-item>
            <v-list-item :to="`/point-of-sale/edit?id=${order?.id}`">
              <div class="d-flex align-center">
                <v-icon class="mr-3" size="18">mdi-tag-edit-outline</v-icon>
                <div class="body-1">Edit Order</div>
              </div>
            </v-list-item>

            <OrderMenuReprintLabel :order />
            <OrderMenuSendPickupMessage :order />
            <OrderMenuPickup :order />
            <OrderMenuResendReceipt :order />
            <OrderMenuRefund :order />
            <OrderMenuCancel :order />
          </v-list>
        </v-menu>
      </div>
    </CHContainer>
    <div class="c-order-body">
      <OrderDetailInfo :order>
        <v-divider v-if="!hidePrice"></v-divider>
        <POSCart v-if="!hidePrice" :order existing-order />
      </OrderDetailInfo>
    </div>
  </CHCard>
</template>

<script lang="ts" setup>
import type { OrderDTO } from '@stealzone/shared';

const props = defineProps({ order: Object as PropType<OrderDTO> });
const emits = defineEmits(['refresh', 'copyQrCodeLink']);

const user = useUser();
const hidePrice = computed(() => user.value?.role?.hidePrice);
</script>

<style lang="scss" scoped>
.order {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: fit-content;
  overflow: hidden;
}

.c-order-body {
  height: 100%;
  overflow: auto;
}
</style>
