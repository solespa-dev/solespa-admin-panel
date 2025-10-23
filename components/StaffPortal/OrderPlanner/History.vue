<template>
  <CHContainer>
    <h3 class="mb-2 font-weight-semibold">Top 10 Order Combination</h3>
    <div class="d-flex flex-column gap-10 mt-1">
      <CHInputDatePicker
        label="History From"
        hide-details
        clearable
        v-model="from"
      />
      <CHInputAutocomplete
        label="Category"
        hide-details
        clearable
        :useOptions="useServiceCategoryOptions"
        v-model="serviceCategory"
      />
    </div>
    <Chart :data :options style="max-height: 50vh" class="mt-2" />
  </CHContainer>
</template>

<script lang="ts" setup>
import type { TimeEstimation } from '@stealzone/shared';
import { Chart } from 'vue-chartjs';

const dayjs = useDayjs();

const from = ref(
  dayjs().subtract(2, 'month').startOf('month').format('YYYY-MM-DD')
);
const serviceCategory = ref();

const key = 'service-option/time-estimation';
const { data: timeEstimation } = useCachedGetFetch<TimeEstimation[]>(key, key, {
  query: () => ({
    from: from.value,
    serviceCategoryId: serviceCategory.value?.id,
  }),
  watch: [from, serviceCategory],
});

const data = computed(() => {
  const labels = [];
  const data1 = []; // avg
  const data2 = []; // exptCompleteWithins

  for (const te of timeEstimation.value ?? []) {
    labels.push(
      te.combination
        ?.map(x => {
          if (x.endsWith(' - ')) x = x.slice(0, -3);
          return x;
        })
        .join(', ')
    );
    data1.push(te.avg);
    data2.push(_max(te.exptCompleteWithins));
  }

  return {
    datasets: [
      {
        type: 'bar',
        label: 'Expt. Complete Within',
        data: data2,
        borderColor: '#1b44ad',
        backgroundColor: '#1b44ad',
        borderRadius: 5,
      },
      {
        type: 'bar',
        label: 'Average Time',
        data: data1,
        borderColor: '#b53130',
        backgroundColor: '#b53130',
        borderRadius: 5,
      },
    ],
    labels,
  };
});

const options = {
  scales: {
    y: {
      ticks: {
        callback: (value: string, index: number) => {
          const label = data.value?.labels[index];
          if (label)
            return label.length > 16 ? label.substr(0, 16) + '...' : label;
          return label;
        },
      },
    },
    x: { ticks: { callback: (value: string) => `${value} d` } },
  },
  indexAxis: 'y',
  maintainAspectRatio: false,
  plugins: {
    datalabels: { anchor: 'end', align: 'end' },
    legend: { position: 'bottom', labels: { padding: 20 } },
  },
};
</script>

<style lang="scss" scoped></style>
