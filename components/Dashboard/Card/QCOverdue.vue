<template>
  <CHCard class="c-dashboard-dialog">
    <CHContainer class="bg-primary">
      <div class="font-weight-semibold text-body-1 text-white">
        QC Overdue ({{ $dayjs().format('MMMM YYYY') }})
      </div>
    </CHContainer>
    <DashboardCardQCOverdueBar v-for="orderItem in data" :orderItem qc-reject />
  </CHCard>
</template>

<script lang="ts" setup>
const staffTaskReg = useRefreshState('order-item');
const { data } = useCachedGetFetch(
  () => `/order-item/staff-portal/qc-overdue-order-item/monthly`,
  { watch: [staffTaskReg.state] }
);
</script>

<style lang="scss">
.c-dashboard-dialog {
  .c-dialog-body {
    padding: 0 !important;
    padding-bottom: 20px !important;
    display: flex;
    flex-direction: column;
    overflow: hidden;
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
