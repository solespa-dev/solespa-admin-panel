<template>
  <CHCard class="c-dashboard-dialog">
    <CHContainer class="bg-primary">
      <div class="font-weight-semibold text-body-1 text-white">
        On Hold Photo
      </div>
    </CHContainer>
    <CHContainer v-if="_isEmpty(data)" class="text-disabled text-body-1 my-2">
      Empty
    </CHContainer>
    <StaffPortalOnHoldPhotoPendingListItem
      v-else
      v-for="onHold in data"
      :onHold
    />
  </CHCard>
</template>

<script lang="ts" setup>
const onHoldImageReg = useRefreshState('on-hold');
const { data } = useCachedGetFetch(() => `/on-hold/pending-photo`, {
  watch: [onHoldImageReg.state],
  query: {
    search: JSON.stringify(''),
    filter: { orderItem: { order: { branch: { id: 1 } } } },
  },
});
</script>

<style lang="scss">
.c-dashboard-dialog {
  .c-dialog-body {
    padding: 0 !important;
    padding-bottom: 20px !important;
    .dialog-body {
      &:last-child {
        .c-task-bar {
          border-bottom: 0;
        }
      }
    }
  }
}
</style>
