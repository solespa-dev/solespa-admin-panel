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
                <div v-for="s in value?.newService">- {{ s }}</div>
              </div>
              <div v-if="value?.serviceOptionRemove">
                <div v-for="s in value?.serviceOptionRemove">
                  - {{ s }} <b class="text-error">Removed</b>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-if="changes?.orderItemRemove">
        <div v-for="value in changes?.orderItemRemove" class="d-flex gap-5">
          <b># {{ value }} - <span class="text-error">Removed</span></b>
        </div>
      </div>
      <div v-if="changes?.newOrderItem">
        <div v-for="value in changes?.newOrderItem" class="">
          <b># {{ value?.no }} - <span class="text-success">Added</span></b>
          <div v-for="s in value?.services">- {{ s }}</div>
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
