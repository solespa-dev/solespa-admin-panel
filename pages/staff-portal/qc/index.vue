<template>
  <StaffPortalPageHeader @refresh="() => handleRefresh(true)">
    Quality Check
  </StaffPortalPageHeader>
  <StaffPortalPageBody v-if="!$route.hash">
    <div class="d-flex flex-column overflow-hidden">
      <CHContainer width-free class="px-0 py-3">
        <StaffPortalTaskInnerTab v-model="tab" :tabs></StaffPortalTaskInnerTab>
      </CHContainer>
      <div class="h-100 overflow-auto flex-1">
        <div class="body-2 d-flex justify-center align-center" v-if="pendingQc">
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
          <div v-if="_isString(item)">{{ item?.replace('- ', '') }}</div>
          <StaffPortalPendingBar
            v-else
            :id="item.id"
            :orderItem="item"
            toEditableQC
          />
        </div>
      </div>
    </div>
  </StaffPortalPageBody>
  <CHContainer style="padding-bottom: 10px" width-free class="pb-2">
    <CHInputText
      bgColor="white"
      v-model.trim="search"
      placeholder="Search"
      hide-details
      prepend-inner-icon="mdi-magnify"
      class="w-100"
      rounded="xl"
    />
  </CHContainer>
</template>

<script lang="ts" setup>
import type { OrderItemDTO } from '@stealzone/shared';

useHead({ title: 'Staff Portal - QC' });
definePageMeta({ layout: 'staff-portal' });

const dayjs = useDayjs();
const { qcInterval } = useSharedState();

const tab = ref('all');
const tabs = computed(() => [
  { title: 'All', value: 'all', amount: dataQc?.value?.length },
  {
    title: 'Express',
    value: 'express',
    amount: seperated.value.express?.length,
  },
  {
    title: 'Overdue',
    value: 'overdue',
    amount: seperated.value.overdue?.length,
  },
  {
    title: 'Pending',
    value: 'pending',
    amount: seperated.value.normal?.length,
  },
]);

const reg = useRefreshState('staff-task/ready-to-touch-up');

const search = useState('qc-search', () => '');

const {
  data: dataQc,
  status: statusQc,
  refresh: refreshQc,
} = useCachedGetFetch<OrderItemDTO[]>('order-item/ready-to-qc', {
  query: () => ({
    limit: -1,
    search:
      search.value != '' ? JSON.stringify({ 'order.no': search.value }) : {},
  }),
  watch: [reg.state, search],
} as FetchOptions<any>);

const pendingQc = computed(() => statusQc.value == 'pending');

const grouped = computed(() =>
  _groupBy(
    _orderBy(dataQc.value ?? [], x => x.lastTouchedUpAt),
    x => {
      const dueDate = dayjs(x?.lastTouchedUpAt).add(
        qcInterval.value?.value ?? 0,
        'hour'
      );
      if (x?.isExpress) return 'Express';
      if (dueDate.isBefore(dayjs())) return `Overdue`;
      return dueDate.format('ddd - DD.MM.YYYY');
    }
  )
);

const seperated = computed(() => {
  let arr: any[] = [];
  let expressArr: any[] = [];
  let overdueArr: any[] = [];
  for (const [date, tasks] of Object.entries(grouped.value)) {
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
  return { express: expressArr, overdue: overdueArr, normal: arr };
});

const _dataQc = computed(() => {
  if (tab.value == 'express') return seperated.value.express;
  if (tab.value == 'overdue') return seperated.value.overdue;
  if (tab.value == 'pending') return seperated.value.normal;
  return [
    ...seperated.value.express,
    ...seperated.value.overdue,
    ...seperated.value.normal,
  ];
});

const handleRefresh = (whiteRefresh?: boolean) =>
  Promise.all([refreshQc(whiteRefresh)]);
</script>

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
