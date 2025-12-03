<template>
  <StaffPortalPageHeader @refresh="() => refresh(true)">
    Dashboard
  </StaffPortalPageHeader>
  <StaffPortalPageBody>
    <CHContainer class="c-card">
      <div
        class="c-alert bg-amber-lighten-4 d-flex flex-column align-end pa-3 rounded-xl"
        v-if="(totalToRespond ?? 0) > 0"
      >
        <div class="d-flex gap-8 mb-2">
          <Icon
            name="material-symbols:notification-important-rounded"
            size="28"
            class="text-orange-accent-4"
            style="min-width: 28px"
          ></Icon>
          <div class="text-caption">
            You have
            <span class="font-weight-semibold">{{ totalToRespond }} items</span>
            due tomorrow, please respond by today if you can pass QC on time or
            you need more times to pass QC.
          </div>
        </div>
        <v-btn
          color="orange-accent-4"
          class="text-capitalize"
          size="small"
          rounded="xl"
          to="/staff-portal/task#to-respond"
        >
          Respond Now
        </v-btn>
      </div>
      <div
        class="c-alert bg-amber-lighten-4 d-flex flex-column align-end pa-3 rounded-xl"
        v-if="(totalToFulfill ?? 0) > 0"
      >
        <div class="d-flex gap-8 mb-2">
          <Icon
            name="material-symbols:notification-important-rounded"
            size="28"
            class="text-orange-accent-4"
            style="min-width: 28px"
          ></Icon>
          <div class="text-caption">
            You have
            <span class="font-weight-semibold">{{ totalToFulfill }} items</span>
            promised to be passed QC today, please fulfill by today.
          </div>
        </div>
        <v-btn
          color="orange-accent-4"
          class="text-capitalize"
          size="small"
          rounded="xl"
          to="/staff-portal/task#to-fulfill"
        >
          Fulfill Now
        </v-btn>
      </div>
      <div class="grid">
        <StaffPortalDashboardCard
          title="Tasks Today"
          :value="totalTaskToday"
          color="#f6d6b1"
          @click="$router.push('/staff-portal/task#to-do')"
          v-ripple
        />
        <StaffPortalDashboardCard
          color="rgb(244, 200, 199)"
          title="To Respond"
          :value="totalToRespond"
          @click="$router.push('/staff-portal/task#to-respond')"
          v-ripple
        >
        </StaffPortalDashboardCard>

        <StaffPortalDashboardCard
          color="rgb(244, 200, 199)"
          title="To Fulfill"
          :value="totalToFulfill"
          @click="$router.push('/staff-portal/task#to-fulfill')"
          v-ripple
        >
        </StaffPortalDashboardCard>

        <StaffPortalDashboardCard
          color="#d7abe6"
          title="Pending"
          :value="totalTaskPending"
          @click="$router.push('/staff-portal/task#pending')"
          v-ripple
        >
        </StaffPortalDashboardCard>
        <StaffPortalDashboardCard
          color="#F5EBB0"
          title="In Progress"
          :value="totalTaskInProgress"
          @click="$router.push('/staff-portal/task#to-do')"
          v-ripple
        >
        </StaffPortalDashboardCard>
        <StaffPortalDashboardCard
          color="#c7e6ab"
          title="Pending TU"
          :value="totalTaskPendingTouchUp"
          @click="$router.push('/staff-portal/task#to-touch-up')"
          v-ripple
        >
          <!-- <CoreIconItemInProgress size="20" /> -->
        </StaffPortalDashboardCard>
      </div>
    </CHContainer>
    <CHContainer class="py-0 d-flex justify-space-between align-center">
      <div>
        <div class="title-3">Monthly Performance</div>
        <div class="body-2">
          {{ showLastMonth ? 'Last Month' : 'This Month' }}
        </div>
      </div>
      <CHButton size="small" @click="showLastMonth = !showLastMonth">
        <div class="d-flex align-center gap-8">
          <Icon name="material-symbols:swap-horiz-rounded" size="16"></Icon>
          {{ showLastMonth ? 'This Mth' : 'Last Mth' }}
        </div>
      </CHButton>
    </CHContainer>
    <CHContainer class="grid pb-0">
      <div class="monthly-card">
        <CHDialog>
          <template #activator="{ props: activator }">
            <div
              class="d-flex flex-column align-center"
              style="flex: 3"
              v-ripple
              v-bind="activator"
            >
              <div class="title-1">{{ totalOverdueTaskMonthly }}</div>
              <div class="body-2">Task Overdue</div>
            </div>
          </template>
          <DashboardCardTaskOverdue />
        </CHDialog>
        <v-divider vertical style="height: 60px" />

        <CHDialog>
          <template #activator="{ props: activator }">
            <div
              class="d-flex flex-column align-center"
              style="flex: 3"
              v-ripple
              v-bind="activator"
            >
              <div class="title-1">{{ totalTouchUpOverdueTaskMonthly }}</div>
              <div class="body-2">TU Overdue</div>
            </div>
          </template>
          <DashboardCardTouchUpOverdue />
        </CHDialog>

        <v-divider vertical style="height: 60px" />

        <!-- DONT REMOVE - QC REJECT -->
        <!-- <CHDialog>
          <template #activator="{props:activator}">
            <div class="d-flex flex-column align-center" style="flex: 3" v-ripple v-bind="activator">
              <div class="title-1">{{ totalQCRedoTaskMonthly }}</div>
              <div class="body-2">QC Reject</div>
            </div>
          </template>
          <DashboardCardQCReject />
        </CHDialog> -->

        <CHDialog>
          <template #activator="{ props: activator }">
            <div
              class="d-flex flex-column align-center"
              style="flex: 3"
              v-ripple
              v-bind="activator"
            >
              <div class="title-1">{{ totalQcOverdueTaskMonthly ?? 0 }}</div>
              <div class="body-2">QC Overdue</div>
            </div>
          </template>
          <DashboardCardQCOverdue />
        </CHDialog>
      </div>
    </CHContainer>

    <CHContainer class="">
      <div class="c-radar py-4 px-2">
        <Radar :data="data" :options="options" />
        <div class="rate-percentage title-1">
          <!-- <span class="caption mr-2">(Excluding Attendance)</span> -->
          {{ ratePercentage?.toFixed(2) }} %
        </div>
      </div>
    </CHContainer>
  </StaffPortalPageBody>
</template>

<style lang="scss" scoped>
.c-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  .grid {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 5px;
  }
}
.monthly-card {
  background-color: $error-color;
  border-radius: 12px;
  padding: 10px 12px;
  display: flex;
  text-align: center;
}
.c-radar {
  border-radius: $secondary-border-radius;
  background-color: $grey-color;
  position: relative;
  .rate-percentage {
    position: absolute;
    bottom: 5px;
    right: 15px;
    color: $primary-color;
  }
}
</style>

<script setup lang="ts">
import { Radar } from 'vue-chartjs';

useHead({ title: 'Staff Portal - Dashboard' });
definePageMeta({ layout: 'staff-portal' });

const dayjs = useDayjs();
const user = useUser();

const refresh = () => {};

const showLastMonth = ref(false);

// top summary
const staffTaskReg = useRefreshState('staff-task');
const { data: totalTaskToday } = useCachedGetFetch(
  () => `/staff-task/staff-portal/total-task`,
  { watch: [staffTaskReg.state] }
);

const orderItemReg = useRefreshState('order-item');
const { data: totalToRespond } = useCachedGetFetch(
  () => `/order-item/staff-portal/to-respond/today/total`,
  { watch: [orderItemReg.state] }
);

const { data: totalToFulfill } = useCachedGetFetch(
  () => `/response/staff-portal/to-fulfill/today/total`,
  { watch: [orderItemReg.state] }
);

const { data: totalTaskInProgress } = useCachedGetFetch(
  () => `/staff-task/staff-portal/total-in-progress-task`,
  { watch: [staffTaskReg.state] }
);

const { data: totalTaskPendingTouchUp } = useCachedGetFetch(
  () => `/staff-task/staff-portal/total-pending-touch-up-task`,
  { watch: [staffTaskReg.state] }
);

const { data: totalTaskPending } = useCachedGetFetch(
  () => `/staff-task/staff-portal/total-pending-task`,
  { watch: [staffTaskReg.state] }
);

// bottom summary
const staffTaskOverdueReg = useRefreshState('staff-task');
const { data: totalOverdueTaskMonthly } = useCachedGetFetch(
  () => `/staff-task/staff-portal/total-overdue-task/monthly`,
  {
    watch: [staffTaskOverdueReg.state, showLastMonth],
    query: () => ({ lastMonth: showLastMonth.value }),
  }
);

const { data: totalTouchUpOverdueTaskMonthly } = useCachedGetFetch(
  () => `/staff-task/staff-portal/total-touch-up-overdue-task/monthly`,
  {
    watch: [staffTaskOverdueReg.state, showLastMonth],
    query: () => ({ lastMonth: showLastMonth.value }),
  }
);

const qcOverdueReg = useRefreshState('order-item');
const { data: totalQcOverdueTaskMonthly } = useCachedGetFetch(
  () => `/order-item/staff-portal/total-qc-overdue-order-item/monthly`,
  {
    watch: [qcOverdueReg.state, showLastMonth],
    query: () => ({ lastMonth: showLastMonth.value }),
  }
);

const staffAttendanceReg = useRefreshState('staff-attendance');
const { data: staffAttendanceRate } = useCachedGetFetch(
  () => `/staff-attendance/staff-portal/attendance-rate`,
  {
    watch: [staffAttendanceReg.state, showLastMonth],
    query: () => ({ lastMonth: showLastMonth.value }),
  }
);

const focusdate = computed(() =>
  dayjs()
    .subtract(showLastMonth.value ? 1 : 0, 'month')
    .format('YYYY-MM-DD')
);

const { data: staffTaskOnTimeRate } = useCachedGetFetch(
  () =>
    `/staff-task/on-time-rate-info/${user.value?.id ?? 0}/${focusdate.value}`,
  { watch: [showLastMonth] }
);
const { data: staffTaskTouchUpOnTimeRate } = useCachedGetFetch(
  () =>
    `/staff-task/touch-up-on-time-rate-info/${user.value?.id ?? 0}/${focusdate.value}`,
  { watch: [showLastMonth] }
);
const { data: qcOnTimeRate } = useCachedGetFetch(
  () =>
    `/order-item/qc-on-time-rate-info/${user.value?.id ?? 0}/${focusdate.value}`,
  { watch: [showLastMonth] }
);
const { data: staffTaskQCRate } = useCachedGetFetch(
  () => `/staff-task/qc-rate-info/${user.value?.id ?? 0}/${focusdate.value}`,
  { watch: [showLastMonth] }
);
const { data: staffTaskNonReturnRate } = useCachedGetFetch(
  () =>
    `/staff-task/non-return-rate-info/${user.value?.id ?? 0}/${focusdate.value}`,
  { watch: [showLastMonth] }
);

const ratePercentage = computed(() =>
  _sum([
    // _toNumber(staffAttendanceRate.value ?? 0),
    _toNumber(((staffTaskOnTimeRate.value?.rate ?? 100) * 25) / 100),
    _toNumber(((staffTaskTouchUpOnTimeRate.value?.rate ?? 100) * 25) / 100),
    _toNumber(((qcOnTimeRate.value?.rate ?? 100) * 20) / 100),
    _toNumber(((staffTaskQCRate.value?.rate ?? 100) * 20) / 100),
    _toNumber(((staffTaskNonReturnRate.value?.rate ?? 100) * 10) / 100),
  ])
);

const data = computed(() => ({
  labels: [
    'QC Approved',
    'Attendance',
    'QC On Time',
    'Task On Time',
    'TU On Time',
    'Non-Return',
  ],
  datasets: [
    {
      data: [
        staffTaskQCRate.value?.rate ?? 100,
        staffAttendanceRate.value ?? 100,
        qcOnTimeRate.value?.rate ?? 100,
        staffTaskOnTimeRate.value?.rate ?? 100,
        staffTaskTouchUpOnTimeRate.value?.rate ?? 100,
        staffTaskNonReturnRate.value?.rate ?? 100,
      ],
      fill: true,
      backgroundColor: 'rgba(27,68,173, 0.2)',
      borderColor: '#1b44ad',
      pointBackgroundColor: '#1b44ad',
      pointBorderColor: '#fff',
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: '#1b44ad',
      beginAtZero: true,
    },
  ],
}));

const options = {
  elements: { line: { borderWidth: 1 } },
  maintainAspectRatio: false,
  scales: {
    r: {
      beginAtZero: true,
      min: 0,
      max: 100,
      suggestedMax: 100,
      ticks: {
        backdropColor: 'rgb(239, 237, 238)',
      },
    },
  },
  plugins: {
    legend: { display: false },
    datalabels: { display: false },
  },
};
</script>
