<template>
  <div class="d-flex flex-column overflow-hidden h-100">
    <CHContainer
      width-free
      class="d-flex gap-15 pt-1 pb-3 report-sale flex-wrap align-center"
    >
      <CHInputDatePicker
        clearable
        v-model:start="startDate"
        v-model:end="endDate"
        hide-details
        range
        density="comfortable"
      />
    </CHContainer>
    <div class="h-100" style="overflow-y: auto">
      <CHContainer width-free id="chart">
        <CHContainer
          width-free
          :class="['pt-0 d-flex flex-column', { 'px-0': smAndDown }]"
        >
          <div>
            <Chart
              :data="qcSummaryData"
              :options="qcSummaryOptions"
              style="height: 400px"
            />
          </div>
        </CHContainer>
      </CHContainer>
      <v-divider></v-divider>
      <div class="pa-4">
        <CHTable :ch-key="pKey">
          <template #other="{ col, item }">
            <div v-if="col.value == 'status'">
              <div
                v-if="item[col.value] == 'A'"
                class="text-success font-weight-semibold"
              >
                Approved
              </div>
              <div
                v-else-if="item[col.value] == 'R'"
                class="text-error font-weight-semibold"
              >
                Rejected
              </div>
              <div v-else class="text-primary font-weight-semibold">
                Pending
              </div>
            </div>
          </template>
        </CHTable>
      </div>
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
import { Chart } from 'vue-chartjs';

const dayjs = useDayjs();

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

const { subPage, pKey } = usePage({ key: 'quality-check' });
useTable(pKey, {
  appearance: { hideSearch: true },
  columns: [
    {
      title: 'Order Item',
      value: 'orderItem',
      transform: x => `#${x.order.no} - ${x.no}`,
      priority: 100,
    },
    { title: 'QC By', value: 'qcBy.name' },
    { title: 'Submit By', value: 'submittedBy.name' },
    {
      title: 'QC Date',
      value: 'qcAt',
      transform: (x, raw) => {
        if (x)
          return `${dayjs(x).format('YYYY-MM-DD')}${raw.isOverdue ? ' (Overdue)' : ''}`;
      },
    },
    {
      title: 'Status',
      value: 'status',
      transform: x => {
        if (x == 'A') return 'Approved';
        else if (x == 'R') return 'Rejected';
        else return 'Pending';
      },
      type: TableColumnType.OTHER,
      priority: -1,
    },
  ],
  hideColumns: ['isOverdue', 'qcBy', 'submittedBy'],
  key: pKey,
});
</script>
