<template>
  <CHCard class="c-dashboard-dialog">
    <CHContainer class="bg-primary">
      <div class="font-weight-semibold text-body-1 text-white">
        Touch Up Overdue ({{ $dayjs().format('MMMM YYYY') }})
      </div>
    </CHContainer>
    <div v-for="task in _data" :class="['', { 'c-date': _isString(task) }]">
      <div v-if="_isString(task)">{{ task }}</div>
      <DashboardCardBar :task v-else touch-up />
    </div>
  </CHCard>
</template>

<script lang="ts" setup>
const reg = useRefreshState('staff-task/ready-to-touch-up');
const { data } = useCachedGetFetch(
  () => `/staff-task/staff-portal/touch-up-overdue-task/monthly`,
  { watch: [reg.state] }
);

const dayjs = useDayjs();

const _data = computed(() => {
  const group = _groupBy(
    _orderBy(data.value ?? [], x => x.touchUpDueDate),
    x => dayjs(x.touchUpDueDate).format('ddd - DD.MM.YYYY')
  );

  let arr: any[] = [];
  let expressArr: any[] = [];
  for (const [date, tasks] of Object.entries(group)) {
    arr.push(date == dayjs().format('ddd - DD.MM.YYYY') ? 'Today' : date);
    arr = [...arr, ..._flatten(tasks)];
  }

  return [...expressArr, ...arr];
});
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
  .c-date {
    @extend .title-3;
    display: flex;
    justify-content: center;
    min-height: 30px;
    background-color: $primary-light-color;
    color: $primary-color;
    align-items: center;
    line-height: 100%;
    position: sticky;
    top: 0;
    z-index: 1000;
  }
  .item {
    &:last-child {
      .c-task-bar {
        border-bottom: none;
      }
    }
  }
}
</style>
