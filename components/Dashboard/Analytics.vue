<template>
  <div class="analytics-list">
    <DashboardAnalyticsBar
      title="Today Sales"
      :total="`RM ${(totalTodaySale ?? 0)?.toFixed(2)}`"
    >
      <template #append>
        <DashboardAnalyticsIndicator
          :percent="countPercent(totalTodaySale, totalPrevTodaySale)"
          small
        />
      </template>
      <DashboardAnalyticsCard
        v-for="item in todaySale"
        :title="item.branch?.name"
        :value="`RM ${(item?.current ?? 0)?.toFixed(2)}`"
      >
        <template #append>
          <DashboardAnalyticsIndicator
            :percent="countPercent(item?.current, item?.previous)"
            small
          />
        </template>
      </DashboardAnalyticsCard>
    </DashboardAnalyticsBar>
    <DashboardAnalyticsBar
      title="Monthly Sales"
      :total="`RM ${(totalMonthSale ?? 0)?.toFixed(2)}`"
    >
      <template #append>
        <DashboardAnalyticsIndicator
          :percent="countPercent(totalMonthSale, totalPrevMonthSale)"
          small
        />
      </template>
      <DashboardAnalyticsCard
        v-for="item in monthSale"
        :title="item.branch?.name"
        :value="`RM ${(item?.current ?? 0)?.toFixed(2)}`"
      >
        <template #append>
          <DashboardAnalyticsIndicator
            :percent="countPercent(item?.current, item?.previous)"
            small
          />
        </template>
      </DashboardAnalyticsCard>
    </DashboardAnalyticsBar>
    <DashboardAnalyticsBar title="Order Overdue" :total="`${totalOverdue}`">
      <DashboardAnalyticsCard
        v-for="item in overdue"
        :title="item.branch?.name"
        :value="`${item?.value}`"
      />
    </DashboardAnalyticsBar>
    <DashboardAnalyticsBar
      title="Reschedule Times"
      :total="`${totalAdjustDateTime}`"
    >
      <DashboardAnalyticsCard
        v-for="item in adjustDateTime"
        :title="item.branch?.name"
        :value="`${item?.value}`"
      />
    </DashboardAnalyticsBar>
    <DashboardAnalyticsBar
      title="Monthly Membership"
      :total="`${totalMonthMembership}`"
    >
      <template #append>
        <DashboardAnalyticsIndicator
          :percent="
            countPercent(totalMonthMembership, totalPrevMonthMembership)
          "
          small
        />
      </template>
      <DashboardAnalyticsCard
        v-for="item in monthMembership"
        :title="item.branch?.name"
        :value="`${item?.current}`"
      >
        <template #append>
          <DashboardAnalyticsIndicator
            :percent="countPercent(item?.current, item?.previous)"
            small
          />
        </template>
      </DashboardAnalyticsCard>
    </DashboardAnalyticsBar>
    <DashboardAnalyticsBar
      title="Quality Control Rate"
      :total="`${(totalQualityControlRate * 100)?.toFixed(2)} %`"
    >
      <DashboardAnalyticsCard
        v-for="item in qualityControlRate"
        :title="item.branch?.name"
        :value="`${(item?.value * 100)?.toFixed(2)} %`"
      />
    </DashboardAnalyticsBar>
  </div>
</template>

<script lang="ts" setup>
import type { BranchDTO } from '@stealzone/shared';

const reg = useRefreshState('branch');
type SummaryCurPrevs = {
  branch: BranchDTO;
  current: number;
  previous: number;
}[];

const orderReg = useRefreshState('order');
const { data: todaySale } = useCachedGetFetch<SummaryCurPrevs>(
  () => `/order/today-sale`,
  { watch: [orderReg.state] }
);
const totalTodaySale = computed(() =>
  _sumBy(todaySale?.value ?? [], x => x?.current)
);
const totalPrevTodaySale = computed(() =>
  _sumBy(todaySale?.value ?? [], x => x?.previous)
);

const { data: monthSale } = useCachedGetFetch<SummaryCurPrevs>(
  () => `/order/month-sale`,
  {
    watch: [orderReg.state],
  }
);
const totalMonthSale = computed(() =>
  _sumBy(monthSale?.value ?? [], x => x?.current)
);
const totalPrevMonthSale = computed(() =>
  _sumBy(monthSale?.value ?? [], x => x?.previous)
);

const { data: monthMembership } = useCachedGetFetch<SummaryCurPrevs>(
  () => `/customer/month-membership`,
  { watch: [reg.state] }
);
const totalMonthMembership = computed(() =>
  _sumBy(monthMembership?.value ?? [], x => x?.current)
);
const totalPrevMonthMembership = computed(() =>
  _sumBy(monthMembership?.value ?? [], x => x?.previous)
);

type SummaryVals = { branch: BranchDTO; value: number }[];

const { data: adjustDateTime } = useCachedGetFetch<SummaryVals>(
  () => `/order-item/adjust-date-time`,
  { watch: [reg.state] }
);
const totalAdjustDateTime = computed(() =>
  _sumBy(adjustDateTime?.value ?? [], x => x?.value)
);

const { data: overdue } = useCachedGetFetch<SummaryVals>(
  () => `/order/overdue`,
  { watch: [reg.state] }
);
const totalOverdue = computed(() =>
  _sumBy(overdue?.value ?? [], x => x?.value)
);

const { data: qualityControlRate } = useCachedGetFetch<SummaryVals>(
  () => `/staff-task/quality-control-rate`,
  { watch: [reg.state] }
);
const totalQualityControlRate = computed(() =>
  _sumBy(qualityControlRate?.value ?? [], x => x?.value)
);

const countPercent = (current: number, previous: number) => {
  if (current + previous == 0) return 0;
  if (previous == 0 || previous == null) return 100;
  return Math.round(((current - previous) / previous) * 100);
};
</script>

<style lang="scss" scoped></style>
