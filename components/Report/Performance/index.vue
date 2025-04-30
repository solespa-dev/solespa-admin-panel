<template>
  <div class="h-100" style="overflow-y: auto">
    <CHContainer width-free>
      <v-row align="end">
        <v-col cols="12" sm="6">
          <CHInputSelect
            hideDetails
            v-model="selectedStaff"
            label="Staff"
            :useOptions="useStaffReportOptions"
          />
        </v-col>
        <v-col cols="12" sm="6">
          <CHInputDatePicker
            clearable
            v-model:start="startDate"
            v-model:end="endDate"
            hide-details
            range
          />
        </v-col>
      </v-row>
      <CHContainer
        width-free
        class="mt-4 d-flex flex-column"
        style="max-height: 400px"
      >
        <div class="d-flex gap-15 justify-center mb-2 mt-1">
          <div class="title-3">
            <span class="mr-2">Total Amount :</span> RM
            {{ performanceTotalAmount }}
          </div>
          <div class="title-3">
            <span class="mr-2">Total Service :</span>
            {{ performanceTotalService }}
          </div>
        </div>
        <Chart :data :options="options" style="height: 400px" />
      </CHContainer>
    </CHContainer>
    <v-divider class="mt-8 mb-6" />
    <CHContainer
      class="d-flex h-100 flex-column flex-md-row-reverse"
      style="gap: 30px"
      width-free
    >
      <ReportPerformanceCommision class="flex-fill" />
      <div class="h-100 pb-4" style="min-height: 540px">
        <CHTable
          v-model:limit="limit"
          v-model:page="page"
          v-model:search="search"
          v-model:sortBy="sortBy"
          :items="performanceCommission?.items"
          :totalItems="performanceCommission?.totalItems"
          :headers
          :appearance
          @click:row="handleEdit"
        >
          <template #top-prepend>
            <h3>Grading</h3>
          </template>
          <template #top-append>
            <CHDialogButton v-model="subPage" text="New">
              <ReportPerformanceForm :pKey />
            </CHDialogButton>
          </template>
          <template #[TableColumnType.TABLE_CHIP]="{ item }">
            <OrderChip :status="item"></OrderChip>
          </template>
          <template #other="{ item, col }">
            <div v-if="col.value == 'customer'">
              <div class="text-body-2 font-weight-semibold">
                {{ item['name'] }}
              </div>
              <div class="text-caption">{{ item['phone'] }}</div>
            </div>
          </template>
        </CHTable>
      </div>
    </CHContainer>
  </div>
</template>

<style lang="scss">
.c-performance-table {
  background-color: $grey-color;
  border-radius: $secondary-border-radius;
}
</style>

<script setup lang="ts">
import type { PerformanceCommisionDTO } from '@stealzone/shared';
import { Chart } from 'vue-chartjs';

const dayjs = useDayjs();

const startDate = ref(dayjs().startOf('month').format('YYYY-MM-DD'));
const endDate = ref(dayjs().format('YYYY-MM-DD'));

const { data: staffOptions } = await useStaffReportOptions();
const selectedStaff = ref(
  _isEmpty(staffOptions.value) ? null : staffOptions.value[0]
);

const query = computed(() => ({
  staffId: selectedStaff.value?.id,
  startDate: startDate.value,
  endDate: endDate.value,
}));
const { data: performance } = useCachedGetFetch<{
  totalAssign?: { date?: string; total?: number }[];
  totalDone?: { date?: string; total?: number }[];
  totalCommissionOnTime?: { date: string; totalCommission?: number }[];
  totalCommissionEarly?: { date: string; totalCommission?: number }[];
}>(`staff-task/performance`, {
  query: () => query.value,
  watch: [query],
});

const { data: performanceTotalAmount } = useCachedGetFetch(
  `staff-task/performance/total-amount`,
  {
    query: () => query.value,
    watch: [query],
  }
);

const { data: performanceTotalService } = useCachedGetFetch(
  `staff-task/performance/total-service`,
  { query: () => query.value, watch: [query] }
);

const { subPage, pKey } = usePage('performance-commision');
const { setForm } = useForm(pKey);
const {
  data: performanceCommission,
  refresh,
  search,
  page,
  limit,
  headers,
  appearance,
  sortBy,
} = useServerTable<PerformanceCommisionDTO>(pKey, pKey, {
  limit: -1,
  appearance: { hideSearch: true },
  columns: [
    {
      title: 'Range',
      value: 'range',
      transform: (v, raw) => `${raw.rangeFrom} - ${raw.rangeTo}`,
      priority: 100,
      type: TableColumnType.STRONG_VALUE,
      sortByName: 'rangeFrom',
    },
    {
      title: 'Commission',
      value: 'commision',
      type: TableColumnType.PRICE,
      priority: -1,
    },
  ],
  hideColumns: ['rangeFrom', 'rangeTo'],
});

const data = computed(() => {
  const totalAssign = _orderBy(
    performance?.value?.totalAssign,
    x => x.date,
    'asc'
  );
  const totalDone = _orderBy(performance?.value?.totalDone, x => x.date, 'asc');
  const commission: Record<string, number> = {};
  for (const comm of performance?.value?.totalCommissionOnTime ?? [])
    commission[comm.date] = comm.totalCommission ?? 0;
  for (const comm of performance?.value?.totalCommissionEarly ?? [])
    commission[comm.date] =
      (comm.totalCommission ?? 0) + (commission[comm.date] ?? 0);

  return {
    datasets: [
      {
        type: 'line',
        label: 'Total Done',
        data: totalDone.map(x => x.total),
        borderColor: 'rgb(27, 68, 173)',
        backgroundColor: 'rgb(27, 68, 173)',
      },
      {
        type: 'line',
        label: 'Total Assigned',
        data: totalAssign.map(x => x.total),
        borderColor: '#e3e8f6',
        backgroundColor: '#e3e8f6',
      },
      {
        type: 'bar',
        label: 'On-time Commission',
        data: _values(commission),
        borderColor: '#1e88e5',
        backgroundColor: '#1e88e5',
      },
    ],
    labels: totalAssign.map(x => x.date),
  };
});

const options = {
  scales: {
    y: { ticks: { callback: (value: any) => 'RM ' + value } },
  },
  maintainAspectRatio: false,
  plugins: { datalabels: { display: false } },
};

const handleEdit = (item: PerformanceCommisionDTO) => {
  setForm(item);
  subPage.value = true;
};
</script>
