<template>
  <CHPage :pKey hide-header>
    <div class="h-100 overflow-hidden d-flex flex-column">
      <DashboardSectionTab v-model="sectionTabIndex" />
      <div class="c-card">
        <v-fade-transition>
          <div
            class="d-flex h-100 pb-4 pt-4 pr-4"
            :style="`overflow-y: hidden; ${smAndDown ? 'flex-direction: column; padding-right: 0 !important;' : ''}`"
            v-if="sectionTabIndex == 0"
          >
            <DashboardTab v-model="tabIndex" v-if="!smAndDown" />
            <CHCard
              :class="[
                'h-100 dashboard-card',
                { 'w-100': !smAndDown, 'mx-4': smAndDown },
              ]"
            >
              <div class="h-100 d-flex flex-column" style="overflow-y: hidden">
                <CHContainer class="pb-0" width-free>
                  <h2 class="font-weight-semibold">Order Overview</h2>
                </CHContainer>
                <CHContainer class="c-branch-list flex-fill pb-0" width-free>
                  <DashboardBranch
                    v-for="branch in data"
                    :branch="branch"
                    :status="status"
                  />
                </CHContainer>
              </div>
            </CHCard>
            <DashboardTab v-model="tabIndex" v-if="smAndDown" class="px-4" />
          </div>
          <CHContainer class="analytics" v-else width-free>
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
              <DashboardAnalyticsBar
                title="Order Overdue"
                :total="`${totalOverdue}`"
              >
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
                      countPercent(
                        totalMonthMembership,
                        totalPrevMonthMembership
                      )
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
          </CHContainer>
        </v-fade-transition>
      </div>
    </div>
  </CHPage>
</template>

<script lang="ts" setup>
import type { BranchDTO } from '@stealzone/shared';

useHead({ title: 'Dashboard' });

const { smAndDown } = useMediaQuery();

const sectionTabIndex = ref(0);
const tabIndex = ref(0);

const status = computed(() => {
  if (tabIndex.value == 0) return 'pending';
  if (tabIndex.value == 1) return 'progress';
  if (tabIndex.value == 2) return 'ready-to-qc';
  if (tabIndex.value == 3) return 'pending-collection';
});

const { pKey } = usePage('dashboard');

const reg = useRefreshState('branch');
const { data, refresh } = useCachedGetFetch(() => `/branch`, {
  watch: [reg.state],
});

type SummaryCurPrevs = {
  branch: BranchDTO;
  current: number;
  previous: number;
}[];

const orderReg = useRefreshState('order');
const { data: todaySale } = useCachedGetFetch<SummaryCurPrevs>(
  () => `/order/today-sale`,
  {
    watch: [orderReg.state],
  }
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

<style lang="scss" scoped>
.c-branch-list {
  display: flex;
  gap: 20px;
  overflow-y: hidden;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
}

.dashboard-card {
  background-color: $grey-color;
  border: 1px solid $primary-border-color;
  padding-bottom: 1px;
}

.analytics {
  overflow-y: auto;
  height: 100%;
  height: 100%;
  .analytics-list {
    display: grid;
    height: fit-content;
    width: 100%;
    grid-template-columns: 1fr;
    gap: 10px;
    @media screen and (min-width: $sm) {
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }
    @media screen and (min-width: $xl) {
      grid-template-columns: 1fr 1fr 1fr;
      gap: 15px;
    }
  }
}
.c-card {
  background-color: white;

  flex: 1;
  width: 100%;
  overflow: hidden;
  border-top-right-radius: $primary-border-radius;
  border-bottom-left-radius: $primary-border-radius;
  border-bottom-right-radius: $primary-border-radius;
}
</style>
