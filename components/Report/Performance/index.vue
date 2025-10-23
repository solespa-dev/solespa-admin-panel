<template>
  <div class="d-flex flex-column overflow-hidden h-100">
    <CHContainer
      width-free
      class="d-flex gap-15 pt-1 pb-3 report-sale flex-wrap align-center"
    >
      <CHInputSelect
        hideDetails
        v-model="selectedStaff"
        label="Staff"
        :useOptions="useStaffReportOptions"
        density="comfortable"
        style="max-width: 200px"
      />
      <CHInputDatePicker
        clearable
        v-model:start="startDate"
        v-model:end="endDate"
        hide-details
        range
        density="comfortable"
      />
      <div class="d-flex align-center overflow-x-auto">
        <CHPageShortcut :sections="shortcutSections" />
      </div>
    </CHContainer>
    <div class="h-100" style="overflow-y: auto">
      <CHContainer width-free id="chart">
        <CHContainer
          width-free
          :class="['pt-0 d-flex flex-column', { 'px-0': smAndDown }]"
        >
          <div class="d-flex gap-15 justify-center mb-2 mt-1">
            <div class="title-3" v-if="isAdmin">
              <span class="mr-2">Total Amount :</span> RM
              {{ performanceTotalAmount }}
            </div>
            <div class="title-3">
              <span class="mr-2">Total Service :</span>
              {{ performanceTotalService }}
            </div>
          </div>
          <div>
            <Chart :data :options="options" style="height: 400px" />
          </div>
          <h3 class="mt-6 mb-1">Quality Check</h3>
          <div>
            <Chart
              :data="qcSummaryData"
              :options="qcSummaryOptions"
              style="height: 400px"
            />
          </div>
        </CHContainer>
      </CHContainer>
      <v-divider class="mb-2" />
      <CHContainer
        class="d-flex h-100 flex-column flex-md-row-reverse"
        style="gap: 30px"
        width-free
        id="commission"
      >
        <ReportPerformanceCommision
          v-model:staff="selectedStaff"
          class="flex-fill"
        />
        <div class="h-100 pb-4" style="min-height: 540px" v-if="isAdmin">
          <CHTable :ch-key="pKey" @click:row="handleEdit">
            <template #top-prepend>
              <h3>Grading</h3>
            </template>
            <template #top-append>
              <CHDialog v-model="subPage" button="New">
                <ReportPerformanceForm :pKey />
              </CHDialog>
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

const user = useUser();
const isAdmin = computed(() => user.value?.role?.reportPermission == 'A');
const shortcutSections = computed(() => {
  const arr = [{ title: 'Chart', key: 'chart' }];
  if (isAdmin.value) arr.push({ title: 'Commission', key: 'commission' });
  return arr;
});

const startDate = ref(dayjs().startOf('month').format('YYYY-MM-DD'));
const endDate = ref(dayjs().format('YYYY-MM-DD'));

const { data: staffOptions } = await useStaffReportOptions();
const selectedStaff = ref();

const { smAndDown } = useMediaQuery();

watch(
  staffOptions,
  () => {
    if (selectedStaff.value) return;
    selectedStaff.value = _isEmpty(staffOptions.value)
      ? null
      : staffOptions.value[0];
  },
  { immediate: true }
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

const { subPage, pKey } = usePage({ key: 'performance-commision' });
const { setForm } = useForm({ key: pKey });
useTable<PerformanceCommisionDTO>(pKey, {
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
  key: pKey,
});

const data = computed(() => {
  const totalAssign = _orderBy(
    performance?.value?.totalAssign,
    x => x.date,
    'asc'
  );

  const dates = totalAssign?.map(x => x.date) ?? [];

  const totalDone = dates?.map(x => {
    const result = performance?.value?.totalDone?.find(y => x == y.date);
    return result ?? { date: x, total: 0 };
  });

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
      ...(isAdmin.value
        ? [
            {
              type: 'bar',
              label: 'On-time Commission',
              data: _values(commission),
              borderColor: '#1e88e5',
              backgroundColor: '#1e88e5',
            },
          ]
        : []),
    ],
    labels: totalAssign.map(x =>
      dayjs(x.date).format(totalAssign?.length > 30 ? 'DD MMM' : 'DD')
    ),
  };
});

const options = {
  scales: {
    y: {
      ticks: {
        callback: (value: any) => (isAdmin.value ? 'RM ' + value : value),
      },
    },
  },
  maintainAspectRatio: false,
  plugins: { datalabels: { display: false } },
};

// qc summary -----------------------
const { data: qcSummary } = useCachedGetFetch<{
  dueDate: { date: string; total: number }[];
  qcBy: { name: string; date: string; total: number }[];
}>('quality-check/summary', {
  query: () => ({ startDate: startDate.value, endDate: endDate.value }),
  watch: [startDate, endDate],
});

const qcSummaryData = computed(() => {
  const start = dayjs(startDate.value);
  const end = dayjs(endDate.value);

  const dates: string[] = [];
  let current = start;

  while (current.isSame(end, 'day') || current.isBefore(end, 'day')) {
    dates.push(current.format('YYYY-MM-DD'));
    current = current.add(1, 'day');
  }

  const groupedQC = _groupBy(qcSummary?.value?.qcBy, x => x.name);

  const groupedTotalDone = Object.fromEntries(
    Object.entries(groupedQC).map(x => [
      x[0],
      x[1].map(y => y.total).reduce((a, b) => _toNumber(a) + _toNumber(b), 0),
    ])
  );

  const totalQCDone = qcSummary?.value?.dueDate
    .map(y => y.total)
    .reduce((a, b) => _toNumber(a) + _toNumber(b), 0);

  const colors = [
    '#1e88e5',
    '#e91e63',
    '#8bc34a',
    '#ff9800',
    '#ffeb3b',
    '#e3e8f6',
  ];

  return {
    datasets: [
      {
        type: 'line',
        label: 'Total Item (Due Date)',
        data: dates?.map(x => {
          return qcSummary?.value?.dueDate?.find(y => y.date == x)?.total ?? 0;
        }),
        borderColor: 'rgba(128, 128, 128, 0.6)',
        backgroundColor: 'rgba(128, 128, 128, 0.6)',
      },
      ...Object.entries(groupedQC)?.map(([staff, value], i) => ({
        type: 'bar',
        label: `${staff} (${groupedTotalDone[staff]} - ${Math.round((groupedTotalDone[staff] / (totalQCDone ?? 0)) * 100)}%)`,
        data: dates?.map(x => {
          return value?.find(y => y.date == x)?.total ?? 0;
        }),
        borderColor: colors[i % colors.length],
        backgroundColor: colors[i % colors.length],
        stack: 'stack1',
      })),
    ],
    labels: dates.map(x =>
      dayjs(x).format(dates?.length > 30 ? 'DD MMM' : 'DD')
    ),
  };
});

const qcSummaryOptions = {
  maintainAspectRatio: false,
  plugins: { datalabels: { display: false } },
};

// ------------

const handleEdit = (item: PerformanceCommisionDTO) => {
  setForm(item);
  subPage.value = true;
};
</script>
