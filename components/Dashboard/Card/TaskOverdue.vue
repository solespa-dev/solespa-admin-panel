<template>
  <CHCard noPadding class="c-dashboard-dialog">
    <CHContainer class="bg-primary">
      <div class="font-weight-semibold text-body-1 text-white">
        Task Overdue ({{ $dayjs().format('MMMM YYYY') }})
      </div>
    </CHContainer>
    <div v-for="task in _data" :class="['', { 'c-date': _isString(task) }]">
      <div v-if="_isString(task)">{{ task }}</div>
      <DashboardCardBar :task v-else />
    </div>
  </CHCard>
</template>

<script lang="ts" setup>
const reg = useRefreshState('staff-task-overdue');
const { data } = useCachedGetFetch(
  () => `/staff-task/staff-portal/overdue-task/monthly`,
  { watch: [reg.state] }
);

const dayjs = useDayjs();

const _data = computed(() => {
  let d = (data.value as []) ?? [];
  const group = _groupBy(d, x =>
    dayjs(x?.estStartedAt).format('ddd - DD.MM.YYYY')
  );
  let arr: any[] = [];
  for (const [date, tasks] of Object.entries(group)) {
    arr.push(date == dayjs().format('ddd - DD.MM.YYYY') ? 'Today' : date);
    arr = [
      ...arr,
      ..._orderBy(_flatten(tasks), x => dayjs(x?.estStartedAt).valueOf()),
    ];
  }
  return arr;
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
