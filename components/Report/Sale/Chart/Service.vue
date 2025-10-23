<template>
  <Chart
    :data
    :options
    :style="{ height: `${_max([300, numberOfLabel * 15])}px` }"
  />
</template>

<script lang="ts" setup>
import { Chart } from 'vue-chartjs';
const props = defineProps({
  variant: {
    type: String as PropType<'amount' | 'quantity'>,
    default: 'amount',
  },
  startDate: String,
  endDate: String,
});

const reg = useRefreshState('order');
const { data: serviceSale } = useCachedGetFetch<any[]>(
  () => `order-item/sale/service/${props.variant}`,
  {
    query: () => ({ startDate: props.startDate, endDate: props.endDate }),
    watch: [
      () => props.startDate,
      () => props.endDate,
      () => props.variant,
      reg.state,
    ],
  }
);

const options = computed(() => {
  return {
    indexAxis: 'y',
    scales: {
      y: { ticks: { autoSkip: false }, beginAtZero: true },
      x: {
        ticks: {
          callback: (value: any) =>
            `${props.variant == 'amount' ? 'RM' : ''} ${value}`,
        },
      },
    },
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, datalabels: { display: false } },
  };
});

const numberOfLabel = computed(() => serviceSale.value?.length ?? 0);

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

  labels = (serviceSale.value ?? [])?.map(x => x.label);
  datasets = toDataset(serviceSale.value ?? []);

  return { datasets, labels };
});
</script>

<style lang="scss" scoped></style>
