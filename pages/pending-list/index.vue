<template>
  <CHPage :pKey hide-header>
    <div class="h-100 overflow-hidden d-flex flex-column">
      <PendingListSectionTab v-model="tabIndex" v-if="smAndDown" />
      <CHCard :class="['h-100', { 'has-tab': smAndDown }]">
        <!-- <CHContainer width-free class="pb-0">
          <div class="d-flex justify-space-between align-center">
            <h3 class="font-weight-semibold">
              {{ smAndDown ? undefined : 'Pending List' }}
            </h3>
          </div>
        </CHContainer> -->
        <div class="c-pending-list">
          <div v-show="!smAndDown || tabIndex == 0" class="c-pending-list-code">
            <ClientOnly> <PendingListReadyToComplete /> </ClientOnly>
          </div>
          <div v-show="!smAndDown || tabIndex == 1" class="c-pending-list-code">
            <ClientOnly> <PendingListReadyToQC /> </ClientOnly>
          </div>
          <div v-show="!smAndDown || tabIndex == 2" class="c-pending-list-code">
            <ClientOnly> <PendingListOnHold /> </ClientOnly>
          </div>
        </div>
      </CHCard>
    </div>
  </CHPage>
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

const tabIndex = ref(0);

const { pKey } = usePage({ key: 'pending-list' });
</script>
