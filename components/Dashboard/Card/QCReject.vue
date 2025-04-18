<template>
  <CoreCardDialog
    :title="`QC Reject (${$dayjs().format('MMMM YYYY')})`"
    class="c-dashboard-dialog"
  >
    <template #body>
      <DashboardCardBar v-for="task in data" :task qc-reject />
    </template>
  </CoreCardDialog>
</template>

<script lang="ts" setup>
const reg = useRefreshState('staff-task');
const { data } = useCachedGetFetch(
  () => `/staff-task/staff-portal/qc-reject-task/monthly`,
  { watch: [reg.state] }
);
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
