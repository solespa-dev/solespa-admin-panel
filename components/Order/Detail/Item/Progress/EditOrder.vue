<template>
  <OrderDetailItemProgressMilestone :title="title" :time="time">
    <div class="c-edited-content">
      <div v-if="changes?.customer">
        <b>Customer:</b>
        {{ changes?.customer.old }}
        <v-icon size="12">mdi-arrow-right</v-icon>
        {{ changes?.customer.new }}
      </div>
      <div v-if="changes?.shipment">
        <b>Shipment - </b>
        <b class="text-error" v-if="_isString(changes?.shipment)">
          {{ changes?.shipment }}
        </b>
        <span v-else>
          {{ changes?.shipment.old }}
          <v-icon size="12">mdi-arrow-right</v-icon>
          {{ changes?.shipment.new }}
        </span>
      </div>
      <div v-if="changes?.staff">
        <b>Sold By - </b>
        {{ changes?.staff.old }}
        <v-icon size="12">mdi-arrow-right</v-icon>
        {{ changes?.staff.new }}
      </div>
      <div v-if="changes?.orderItem">
        <div v-for="(value, key) in changes?.orderItem">
          <div class="">
            <b># {{ key }} - <span class="text-primary">Updated</span></b>
            <div>
              <div v-if="value?.expressFee">
                Express Fee: RM {{ value?.expressFee.old }}
                <v-icon size="12">mdi-arrow-right</v-icon> RM
                {{ value?.expressFee.new }}
              </div>
              <div v-if="value?.newService">
                <div v-for="s in value?.newService">
                  <b class="font-weight-semibold text-success">Added</b> -
                  {{ s }}
                </div>
              </div>
              <div v-if="value?.serviceOptionRemoved">
                <div v-for="s in value?.serviceOptionRemoved">
                  <b class="font-weight-semibold text-error">Removed</b> -
                  {{ s }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-if="changes?.orderItemRemove">
        <div v-for="value in changes?.orderItemRemove" class="d-flex gap-5">
          <b
            ># {{ value }} -
            <span class="font-weight-semibold text-error">Removed</span></b
          >
        </div>
      </div>
      <div v-if="changes?.newOrderItem">
        <div v-for="value in changes?.newOrderItem" class="">
          <b
            ># {{ value?.no }} -
            <span class="font-weight-semibold text-success">New</span></b
          >
          <div v-for="s in value?.services">- {{ s }}</div>
        </div>
      </div>
      <div v-if="changes?.discount">
        <b class="font-weight-semibold">Discount :</b>
        RM {{ changes?.discount.old }}
        <v-icon size="12">mdi-arrow-right</v-icon>
        RM {{ changes?.discount.new }}
      </div>
      <div v-if="changes?.payment" class="mt-1 d-flex gap-10">
        <b class="font-weight-semibold">Payment Total :</b>
        <div class="bg-primary px-3 rounded-xl">
          RM {{ changes?.payment.old }}
          <v-icon size="12">mdi-arrow-right</v-icon>
          RM {{ changes?.payment.new }}
        </div>
      </div>
    </div>
    <div>Edited By: {{ value?.staff?.name }}</div>
  </OrderDetailItemProgressMilestone>
</template>

<script lang="ts" setup>
import type { OrderLogDTO } from '@stealzone/shared';

const props = defineProps({
  value: Object as PropType<OrderLogDTO>,
  time: String,
  title: String,
});

const changes = computed(() => props.value?.changes);
</script>

<style lang="scss" scoped>
.c-edited-content {
  border-left: 3px solid $primary-color;
  padding: 2px 0;
  margin: 4px 0;
  padding-left: 7px;
}
</style>
