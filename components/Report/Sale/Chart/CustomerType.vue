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

const dayjs = useDayjs()

const reg = useRefreshState('order');
const { data: customerTypeSale } = useCachedGetFetch<any[]>(
  'payment/sale/customer-type',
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
    plugins: { datalabels: { display: false } },
  };
});

const numberOfLabel = computed(() => customerTypeSale.value?.length ?? 0);

const data = computed(() => {
  let datasets: { type: string; data: any[]; backgroundColor: string }[] = [];
  let labels = [];

  const dates = _uniq(
    _flatten(
      (customerTypeSale.value ?? [])?.map(x =>
        Object.values(x.value).map(y => y?.date)
      )
    )
  );
  const toData = (x: { date: string; total: number }[]) => {
    const xDic = Object.fromEntries(x.map(y => [y.date, y.total]));
    return dates.map(y => _get(xDic, y as string) ?? 0);
  };
  labels = dates.map(x =>
    dayjs(x).format(dates?.length > 30 ? 'DD MMM' : 'DD')
  );

  const lengthOfSale = (customerTypeSale.value ?? [])?.length;

  datasets = (customerTypeSale.value ?? [])?.map((x, i) => ({
    type: 'line',
    label: x?.label,
    data: toData(x?.value),
    borderColor: `rgba(27, 68, 173,${(1 * (lengthOfSale - i)) / lengthOfSale})`,
    backgroundColor: `rgba(27, 68, 173,${(1 * (lengthOfSale - i)) / lengthOfSale})`,
  }));

  return { datasets, labels };
});
</script>

<style lang="scss" scoped></style>
