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
const { data: customerTypeSaleMonthly } = useCachedGetFetch<any[]>(
  'payment/sale/customer-type/monthly',
  { watch: [reg.state] }
);

const options = computed(() => {
  return {
    indexAxis: 'x',
    scales: {
      x: { ticks: { autoSkip: false }, beginAtZero: true },
    },
    maintainAspectRatio: false,
    plugins: { datalabels: { display: false } },
  };
});

const numberOfLabel = computed(
  () => customerTypeSaleMonthly.value?.length ?? 0
);

const data = computed(() => {
  let datasets: { type: string; data: any[]; backgroundColor: string }[] = [];

  const monthYears = Array.from(
    new Set(
      customerTypeSaleMonthly.value
        ?.map(x => x.value?.map(y => y.monthYear))
        .flat(1)
    )
  );

  const toData = (x: { monthYear: string; total: number }[]) => {
    const xDic = Object.fromEntries(x.map(y => [y.monthYear, y.total]));
    return monthYears?.map(y => _get(xDic, y as string) ?? 0) ?? [];
  };

  const lengthOfSale = (customerTypeSaleMonthly.value ?? [])?.length;

  datasets = (customerTypeSaleMonthly.value ?? [])?.map((x, i) => ({
    type: 'bar',
    label: x?.label,
    data: toData(x?.value),
    borderColor: `rgba(27, 68, 173,${(1 * (lengthOfSale - i)) / lengthOfSale})`,
    backgroundColor: `rgba(27, 68, 173,${(1 * (lengthOfSale - i)) / lengthOfSale})`,
  }));

  return { datasets, labels: monthYears };
});
</script>

<style lang="scss" scoped></style>
