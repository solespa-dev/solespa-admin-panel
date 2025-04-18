<template>
  <StaffPortalPageHeader @refresh="() => handleRefresh(true)">
    Pending List
    <template #subheader>
      <div class="title-2" style="text-align: center; color: white">
        Touch Up
      </div>
    </template>
  </StaffPortalPageHeader>
  <div class="d-flex flex-column gap-12 flex-fill" style="overflow: hidden">
    <StaffPortalPageBody>
      <div
        class="body-2 d-flex justify-center align-center h-100"
        v-if="pendingQc"
      >
        <v-progress-circular
          :size="32"
          :width="2"
          color="primary"
          indeterminate
        />
      </div>
      <div
        class="body-2 d-flex justify-center align-center h-100"
        v-else-if="!pendingQc && _isEmpty(_dataComplete)"
      >
        Empty
      </div>
      <div
        v-for="item in _dataComplete"
        :class="[
          'item',
          {
            'c-date': _isString(item),
            'error-title': item == 'Overdue',
            'warning-title': item == 'Express',
          },
        ]"
        v-else
      >
        <div v-if="_isString(item)">{{ item }}</div>
        <StaffPortalPendingBar
          v-else
          :id="item.id"
          :staffTask="item"
          toComplete
        />
      </div>
    </StaffPortalPageBody>
    <CHContainer
      v-if="!$route.hash"
      class="title-2 py-0"
      style="text-align: center"
    >
      Quality Check
    </CHContainer>
    <StaffPortalPageBody v-if="!$route.hash">
      <div
        class="body-2 d-flex justify-center align-center h-100"
        v-if="pendingQc"
      >
        <v-progress-circular
          :size="32"
          :width="2"
          color="primary"
          indeterminate
        />
      </div>
      <div
        class="body-2 d-flex justify-center align-center h-100"
        v-else-if="!pendingQc && _isEmpty(_dataQc)"
      >
        Empty
      </div>
      <div
        v-for="item in _dataQc"
        :class="[
          'item',
          {
            'c-date': _isString(item),
            'error-title': item == 'Overdue',
            'warning-title': item == 'Express',
          },
        ]"
        v-else
      >
        <div v-if="_isString(item)">{{ item }}</div>
        <StaffPortalPendingBar v-else :id="item.id" :orderItem="item" />
      </div>
    </StaffPortalPageBody>
  </div>
</template>
<style lang="scss" scoped>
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
.error-title {
  background-color: $error-color;
  color: $error-dark-color;
}
.warning-title {
  background-color: $warning-color;
  color: $warning-dark-color;
}
.item {
  &:last-child {
    .c-order-item-bar {
      border-bottom: none;
    }
  }
}
</style>
<script lang="ts" setup>
import type { StaffTaskDTO } from '@stealzone/shared';

useHead({ title: 'Staff Portal - QC' });
definePageMeta({ layout: 'staff-portal' });

const route = useRoute();
const dayjs = useDayjs();
const { qcInterval } = useSharedState();

const reg = useRefreshState('staff-task/ready-to-touch-up');
const {
  data: dataComplete,
  refresh: refreshComplete,
  status: statusComplete,
} = useCachedGetFetch<StaffTaskDTO[]>(
  'staff-task/ready-to-touch-up/staff-portal',
  {
    query: { limit: -1 },
    watch: [reg.state],
  } as FetchOptions<any>
);

const _dataComplete = computed(() => {
  const group = _groupBy(
    _orderBy(dataComplete.value ?? [], x => x.touchUpDueDate),
    x => {
      if (x?.orderItem?.isExpress) return 'Express';
      if (x.isTouchUpOverdue) return 'Overdue';
      return dayjs(x.touchUpDueDate).format('ddd - DD.MM.YYYY');
    }
  );

  let arr: any[] = [];
  let expressArr: any[] = [];
  let overdueArr: any[] = [];
  for (const [date, tasks] of Object.entries(group)) {
    if (date == 'Express') {
      expressArr.push(date);
      expressArr = [...expressArr, ..._flatten(tasks)];
    } else if (date == 'Overdue') {
      overdueArr.push(date);
      overdueArr = [...overdueArr, ..._flatten(tasks)];
    } else {
      arr.push(date == dayjs().format('ddd - DD.MM.YYYY') ? 'Today' : date);
      arr = [...arr, ..._flatten(tasks)];
    }
  }

  return [...expressArr, ...overdueArr, ...arr];
});

const {
  data: dataQc,
  status: statusQc,
  refresh: refreshQc,
} = useCachedGetFetch<StaffTaskDTO[]>('order-item/ready-to-qc', {
  query: { limit: -1, search: '' },
  watch: [reg.state],
} as FetchOptions<any>);

const user = useUser();
const pendingQc = computed(() => statusQc.value == 'pending');

const _dataQc = computed(() => {
  const filteredQC = dataQc.value?.filter(x =>
    x?.staffTask?.some(y => y.staff.id == user.value?.id)
  );

  const group = _groupBy(
    _orderBy(filteredQC ?? [], x => x.lastTouchedUpAt),
    x => {
      const dueDate = dayjs(x?.lastTouchedUpAt).add(
        qcInterval.value?.value,
        'hour'
      );
      if (x?.isExpress) return 'Express';
      if (dueDate.isBefore(dayjs())) return 'Overdue';
      return dueDate.format('ddd - DD.MM.YYYY');
    }
  );

  let arr: any[] = [];
  let expressArr: any[] = [];
  let overdueArr: any[] = [];
  for (const [date, tasks] of Object.entries(group)) {
    if (date == 'Express') {
      expressArr.push(date);
      expressArr = [...expressArr, ..._flatten(tasks)];
    } else if (date == 'Overdue') {
      overdueArr.push(date);
      overdueArr = [...overdueArr, ..._flatten(tasks)];
    } else {
      arr.push(date == dayjs().format('ddd - DD.MM.YYYY') ? 'Today' : date);
      arr = [...arr, ..._flatten(tasks)];
    }
  }

  return [...expressArr, ...overdueArr, ...arr];

  // const group = _groupBy(
  //   _orderBy(filteredQC, (x) => x?.order?.id),
  //   (x) => {
  //     if (x?.isExpress) return "Express";
  //     return `#${x?.order?.no}`;
  //   }
  // );

  // let arr: any[] = [];
  // let expressArr: any[] = [];
  // for (const [date, tasks] of Object.entries(group)) {
  //   if (date == "Express") {
  //     expressArr.push(date);
  //     expressArr = [...expressArr, ..._flatten(tasks)];
  //   } else {
  //     arr.push(date == dayjs().format("ddd - DD.MM.YYYY") ? "Today" : date);
  //     arr = [...arr, ..._flatten(tasks)];
  //   }
  // }
  // return [...expressArr, ...arr];
});

const handleRefresh = (whiteRefresh?: boolean) =>
  Promise.all([refreshComplete(), refreshQc(whiteRefresh)]);
</script>
