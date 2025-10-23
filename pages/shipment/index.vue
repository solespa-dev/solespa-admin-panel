<template>
  <div class="h-100 overflow-hidden d-flex flex-column">
    <ShipmentSectionTab v-model="tabIndex" v-if="smAndDown" />
    <CHCard :class="['h-100', { 'has-tab': smAndDown }]">
      <div class="c-pending-list">
        <div v-if="!smAndDown || tabIndex == 0" class="c-pending-list-code">
          <ClientOnly><ShipmentPending /></ClientOnly>
        </div>
        <div v-if="!smAndDown || tabIndex == 1" class="c-pending-list-code">
          <ClientOnly><ShipmentShipped /></ClientOnly>
        </div>
        <!-- <div v-if="!smAndDown || tabIndex == 2" class="c-pending-list-code">
              <ShipmentDelivered />
            </div> -->
      </div>
    </CHCard>
  </div>
</template>
<style lang="scss" scoped>
.has-tab {
  border-top-left-radius: unset !important;
  padding-top: 4px;
}

.c-pending-list {
  display: flex;
  height: 100%;
  overflow: hidden;
  .c-pending-list-code {
    flex: 1;
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow: hidden;
    border-right: 1px solid $grey-color;
    .c-list {
      height: 100%;
      .list {
        display: flex;
        flex: 1;
        flex-direction: column;
        overflow: auto;
        .c-bar {
          display: flex;
          flex-direction: column;
          width: 100%;
        }
      }
    }
  }
  .c-loyalty-stamp {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
}
</style>
<script lang="ts" setup>
useHead({ title: 'Pending List' });

const { smAndDown } = useMediaQuery();

const { pKey } = usePage({ key: 'shipment' });

const tabIndex = ref(0);
</script>
