<template>
  <Chart
    :data
    :options
    :style="{ height: `${_max([300, numberOfLabel * 15])}px` }"
  />
</template>

<script lang="ts" setup>
import { Chart } from 'vue-chartjs';
const props = defineProps({ startDate: String, endDate: String });

const reg = useRefreshState('order');
const { data: membershipSale } = useCachedGetFetch<any[]>(
  'payment/sale/membership',
  {
    query: () => ({ startDate: props.startDate, endDate: props.endDate }),
    watch: [() => props.startDate, () => props.endDate, reg.state],
  }
);

const options = computed(() => {
  return {
    indexAxis: 'x',
    scales: {
      x: { ticks: { autoSkip: false }, beginAtZero: true },
      y: { ticks: { callback: (value: any) => `RM ${value}` } },
    },
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, datalabels: { display: false } },
  };
});

const numberOfLabel = computed(() => membershipSale.value?.length ?? 0);

const data = computed(() => {
  let datasets: {
    type: string;
    label: string;
    data: any[];
    backgroundColor: string;
  }[] = [];
  let labels = [];
  const toDataset = (sale: any[]) => [
    {
      type: 'bar',
      label: 'Bar Dataset',
      data: sale.map(x => x.value),
      backgroundColor: 'rgb(27, 68, 173)',
    },
  ];

  labels = (membershipSale.value ?? [])?.map(x => x.label);
  datasets = toDataset(membershipSale.value ?? []);

  return { datasets, labels };
});
</script>

<style lang="scss" scoped></style>
