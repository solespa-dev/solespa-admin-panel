<template>
  <StaffPortalPageHeader @refresh="() => refresh(true)">
    Dashboard
  </StaffPortalPageHeader>
  <StaffPortalPageBody>
    <CHContainer class="c-card">
      <StaffPortalDashboardCard
        title="Tasks Today"
        :value="totalTaskToday"
        color="#f6d6b1"
        @click="$router.push('/staff-portal/task#today')"
        v-ripple
      />
      <div class="grid">
        <StaffPortalDashboardCard
          color="#d7abe6"
          title="Pending"
          :value="totalTaskPending"
          @click="$router.push('/staff-portal/task#pending')"
          v-ripple
        >
          <CoreIconItemPending size="20" />
        </StaffPortalDashboardCard>
        <StaffPortalDashboardCard
          color="#F5EBB0"
          title="In Progress"
          :value="totalTaskInProgress"
          @click="$router.push('/staff-portal/task#in-progress')"
          v-ripple
        >
          <CoreIconItemInProgress size="20" />
        </StaffPortalDashboardCard>
        <StaffPortalDashboardCard
          color="#c7e6ab"
          title="Pending TU"
          :value="totalTaskPendingTouchUp"
          @click="$router.push('/staff-portal/pending#touch-up')"
          v-ripple
        >
          <!-- <CoreIconItemInProgress size="20" /> -->
        </StaffPortalDashboardCard>
      </div>
    </CHContainer>
    <CHContainer class="title-3 py-0">Monthly Performance</CHContainer>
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
          {{ Math.round(ratePercentage) }} %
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
    gap: 10px;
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

const staffTaskReg = useRefreshState('staff-task');
const { data: totalTaskToday } = useCachedGetFetch(
  () => `/staff-task/staff-portal/total-task`,
  { watch: [staffTaskReg.state] }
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

const { data: totalQCRedoTaskMonthly } = useCachedGetFetch(
  () => `/qc-tracking/staff-portal/total-qc-redo-task/monthly`,
  { watch: [staffTaskReg.state] }
);

const staffTaskOverdueReg = useRefreshState('staff-task');
const { data: totalOverdueTaskMonthly } = useCachedGetFetch(
  () => `/staff-task/staff-portal/total-overdue-task/monthly`,
  { watch: [staffTaskOverdueReg.state] }
);

const { data: totalTouchUpOverdueTaskMonthly } = useCachedGetFetch(
  () => `/staff-task/staff-portal/total-touch-up-overdue-task/monthly`,
  { watch: [staffTaskOverdueReg.state] }
);

const qcOverdueReg = useRefreshState('order-item');
const { data: totalQcOverdueTaskMonthly } = useCachedGetFetch(
  () => `/order-item/staff-portal/total-qc-overdue-order-item/monthly`,
  { watch: [qcOverdueReg.state] }
);

const staffAttendanceReg = useRefreshState('staff-attendance');
const { data: staffAttendanceRate } = useCachedGetFetch(
  () => `/staff-attendance/staff-portal/attendance-rate`,
  { watch: [staffAttendanceReg.state] }
);

const { data: staffTaskOnTimeRate } = useCachedGetFetch(
  () =>
    `/staff-task/on-time-rate-info/${user.value?.id ?? 0}/${dayjs().format('YYYY-MM-DD')}`
);
const { data: staffTaskTouchUpOnTimeRate } = useCachedGetFetch(
  () =>
    `/staff-task/touch-up-on-time-rate-info/${user.value?.id ?? 0}/${dayjs().format('YYYY-MM-DD')}`
);
const { data: qcOnTimeRate } = useCachedGetFetch(
  () =>
    `/order-item/qc-on-time-rate-info/${user.value?.id ?? 0}/${dayjs().format('YYYY-MM-DD')}`
);
const { data: staffTaskQCRate } = useCachedGetFetch(
  () =>
    `/staff-task/qc-rate-info/${user.value?.id ?? 0}/${dayjs().format('YYYY-MM-DD')}`
);
const { data: staffTaskNonReturnRate } = useCachedGetFetch(
  () =>
    `/staff-task/non-return-rate-info/${user.value?.id ?? 0}/${dayjs().format('YYYY-MM-DD')}`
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
