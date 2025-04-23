<template>
  <div>
    <div class="d-flex gap-10 align-end">
      <CHInputSelect
        hideDetails
        v-model="selectedStaff"
        label="Staff"
        :useOptions="useStaffReportOptions"
      />
      <CHInputSelect
        hideDetails
        v-model="selectedMonth"
        label="Month"
        :options="monthOptions"
      />
      <CHInputSelect
        hideDetails
        v-model="selectedYear"
        label="Year"
        :options="_orderBy(yearOptions, x => x.optionName, 'desc')"
      />
    </div>
    <div class="pb-4">
      <!-- <div class="mt-4">
        <Radar :data="data" :options="options" />
      </div> -->

      <div class="mt-4 mb-2 d-flex justify-space-between align-center">
        <div class="title-3">Ontime Rate (task)</div>
        <div class="body-2" v-if="!onTimeRatePending">
          {{ _onTimeRate.toFixed(2) }} %
        </div>
      </div>
      <div class="d-flex justify-space-between">
        <div v-if="onTimeRatePending">-</div>
        <div class="body-1" v-else>
          {{ onTimeRate?.ontime }} / {{ onTimeRate?.total }}
        </div>
        <v-progress-circular
          color="primary"
          indeterminate
          size="15"
          width="2"
          v-if="onTimeRatePending"
        />
        <div class="subtitle-2" v-else>
          {{ (onTimeRate?.rate ?? 100)?.toFixed(2) }} %
        </div>
      </div>

      <div class="mt-4 mb-2 d-flex justify-space-between align-center">
        <div class="title-3">Ontime Rate (touchup)</div>
        <div class="body-2" v-if="!touchUpOnTimeRatePending">
          {{ _touchUpOnTimeRate.toFixed(2) }} %
        </div>
      </div>
      <div class="d-flex justify-space-between">
        <div v-if="touchUpOnTimeRatePending">-</div>
        <div class="body-1" v-else>
          {{ touchUpOnTimeRate?.ontime }} / {{ touchUpOnTimeRate?.total }}
        </div>
        <v-progress-circular
          color="primary"
          indeterminate
          size="15"
          width="2"
          v-if="touchUpOnTimeRatePending"
        />
        <div class="subtitle-2" v-else>
          {{ (touchUpOnTimeRate?.rate ?? 100)?.toFixed(2) }} %
        </div>
      </div>

      <div class="mt-4 mb-2 d-flex justify-space-between align-center">
        <div class="title-3">Ontime Rate (qc)</div>
        <div class="body-2" v-if="!qcOnTimeRatePending">
          {{ _qcOnTimeRate.toFixed(2) }} %
        </div>
      </div>
      <div class="d-flex justify-space-between">
        <div v-if="qcOnTimeRatePending">-</div>
        <div class="body-1" v-else>
          {{ qcOnTimeRate?.ontime }} / {{ qcOnTimeRate?.total }}
        </div>
        <v-progress-circular
          color="primary"
          indeterminate
          size="15"
          width="2"
          v-if="qcOnTimeRatePending"
        />
        <div class="subtitle-2" v-else>
          {{ (qcOnTimeRate?.rate ?? 100)?.toFixed(2) }} %
        </div>
      </div>

      <div class="mt-4 mb-2 d-flex justify-space-between align-center">
        <div class="title-3">QC Approve Rate</div>
        <div class="body-2" v-if="!approvedRatePending">
          {{ _approvedRate.toFixed(2) }} %
        </div>
      </div>
      <div class="d-flex justify-space-between">
        <div v-if="approvedRatePending">-</div>
        <div class="body-1" v-else>
          {{ approvedRate?.approvedTask }} / {{ approvedRate?.total }}
        </div>
        <v-progress-circular
          color="primary"
          indeterminate
          size="15"
          width="2"
          v-if="approvedRatePending"
        />
        <div class="subtitle-2" v-else>
          {{ (approvedRate?.rate ?? 100)?.toFixed(2) }} %
        </div>
      </div>

      <div class="mt-4 mb-2 d-flex justify-space-between align-center">
        <div class="title-3">Non-returned Rate</div>
        <div class="body-2" v-if="!nonReturnRatePending">
          {{ _nonReturnRate.toFixed(2) }} %
        </div>
      </div>
      <div class="d-flex justify-space-between">
        <div v-if="nonReturnRatePending">-</div>
        <div class="body-1" v-else>
          {{ nonReturnRate?.nonReturnTask }} / {{ nonReturnRate?.total }}
        </div>
        <v-progress-circular
          color="primary"
          indeterminate
          size="15"
          width="2"
          v-if="nonReturnRatePending"
        />
        <div class="subtitle-2" v-else>
          {{ (nonReturnRate?.rate ?? 100)?.toFixed(2) }} %
        </div>
      </div>

      <v-divider class="my-3" />
      <div class="d-flex justify-space-between align-center">
        <div v-if="gradeLoading">-</div>
        <div class="subtitle-2" v-else>
          {{ grade?.position }} ({{ grade?.grade }})
        </div>
        <v-progress-circular
          color="primary"
          indeterminate
          size="15"
          width="2"
          v-if="gradeLoading"
        />
        <div class="title-3" v-else>{{ average?.toFixed(2) }} %</div>
      </div>
    </div>
    <div>
      <div>
        <div class="d-flex justify-space-between align-center">
          <div class="title-2 mb-2">Commision</div>
          <v-menu
            :close-on-content-click="false"
            style="z-index: 100 !important"
          >
            <template v-slot:activator="{ props }">
              <v-btn flat icon size="x-small" v-bind="props" color="primary">
                <v-icon size="x-large">mdi-dots-horizontal</v-icon>
              </v-btn>
            </template>
            <v-list class="c-menu" density="compact">
              <!-- <v-list-item @click="handleCopyQrCodeLink" v-if="data?.canceledAt == null">
                <div class="d-flex align-center">
                  <v-icon class="mr-3" size="18">mdi-qrcode</v-icon>
                  <div class="body-1">Copy Qr Link</div>
                </div>
              </v-list-item>
              <v-list-item :to="`/point-of-sale/edit?id=${data?.id}`">
                <div class="d-flex align-center">
                  <v-icon class="mr-3" size="18">mdi-tag-edit-outline</v-icon>
                  <div class="body-1">Edit Order</div>
                </div>
              </v-list-item> -->

              <ReportPerformanceMenuPreference />
              <ReportPerformanceMenuExport
                :staff-name="selectedStaff?.name"
                :month="`${selectedMonth?.optionName} ${selectedYear?.optionName}`"
                :selectedStaff
                :focusDate
              />
              <!-- <OrderMenuSendPickupMessage :order="data" />
              <OrderMenuPickup :order="data" />
              <OrderMenuResendReceipt :order="data" />
              <OrderMenuRefund :order="data" />
              <OrderMenuCancel :order="data" /> -->
            </v-list>
          </v-menu>
        </div>
      </div>

      <div class="d-flex justify-space-between gap-10 mt-2">
        <div class="body-1">Panelty Limit</div>
        <div class="title-3" style="white-space: nowrap">
          x {{ penaltyLimit }}
        </div>
      </div>
      <v-divider class="mt-2 mb-3"></v-divider>
      <div class="d-flex justify-space-between gap-10">
        <div class="body-1">{{ grade?.position }} ({{ grade?.grade }})</div>
        <div class="title-3" style="white-space: nowrap">
          RM {{ grade?.commision?.toFixed(2) }}
        </div>
      </div>
      <div class="d-flex justify-space-between gap-10">
        <div class="body-1">
          Task Commission
          <span class="body-2"
            >x {{ onTimeCommission?.total ?? 0 }} Services</span
          >
        </div>
        <div class="title-3" style="white-space: nowrap">
          RM {{ (onTimeCommission?.totalCommission ?? 0)?.toFixed(2) }}
        </div>
      </div>
      <div class="d-flex justify-space-between gap-10">
        <div class="body-1">
          Task Commission (Early)
          <span class="body-2"
            >x {{ earlyCommission?.total ?? 0 }} Services</span
          >
        </div>
        <div class="title-3" style="white-space: nowrap">
          RM {{ (earlyCommission?.totalCommission ?? 0)?.toFixed(2) }}
        </div>
      </div>
      <div class="d-flex justify-space-between gap-10">
        <div class="body-1">
          Penalty (Return Service)
          <span class="body-2">x {{ returnPenalty?.total ?? 0 }} Services</span>
        </div>
        <div class="title-3" style="white-space: nowrap">
          - RM {{ (returnPenalty?.totalCommission ?? 0)?.toFixed(2) }}
        </div>
      </div>
      <div class="d-flex justify-space-between gap-10">
        <div class="body-1">
          Penalty (Reject Service)
          <span class="body-2">x {{ rejectPenalty?.total ?? 0 }} Services</span>
        </div>
        <div class="title-3" style="white-space: nowrap">
          - RM {{ (rejectPenalty?.totalCommission ?? 0)?.toFixed(2) }}
        </div>
      </div>
      <v-divider class="my-2"></v-divider>
      <div class="d-flex justify-space-between">
        <div class="title-3">Total</div>
        <div class="title-2">RM {{ totalCommission?.toFixed(2) }}</div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped></style>

<script setup lang="ts">
const dayjs = useDayjs();
const yearOptions = computed(() =>
  Array(dayjs().year() + 1 - 2024)
    .fill(2024)
    .map((x, i) => ({ id: x + i, optionName: `${x + i}` }))
);

const { data: grading } = useCachedGetFetch('performance-commision');

const { data: staffOptions } = await useStaffReportOptions();

const selectedStaff = ref(
  _isEmpty(staffOptions.value) ? null : staffOptions.value[0]
);
const selectedMonth = ref(monthOptions.find(x => x.id == dayjs().month()));
const selectedYear = ref({ id: dayjs().year(), optionName: dayjs().year() });

// const dialogStates = useRefreshState('dialog');
// const isDialogOpen = computed(() => !_isEmpty(dialogStates.activeQueue.value));

const penaltyLimit = usePenaltyLimitConfig();

const focusDate = computed(() => {
  let date = dayjs();
  if (selectedMonth.value) date = date.set('month', selectedMonth.value.id);
  if (selectedYear.value) date = date.set('year', selectedYear.value.id);
  return date;
});

const { data: onTimeRate, status: onTimeRateStatus } = useCachedGetFetch(
  () =>
    `/staff-task/on-time-rate-info/${selectedStaff.value?.id ?? 0}/${focusDate.value.format('YYYY-MM-DD')}`,
  { watch: [selectedStaff, focusDate] }
);
const onTimeRatePending = computed(() => onTimeRateStatus.value == 'pending');
const { data: touchUpOnTimeRate, status: touchUpOnTimeRateStatus } =
  useCachedGetFetch(
    () =>
      `/staff-task/touch-up-on-time-rate-info/${selectedStaff.value?.id ?? 0}/${focusDate.value.format('YYYY-MM-DD')}`,
    { watch: [selectedStaff, focusDate] }
  );
const touchUpOnTimeRatePending = computed(
  () => touchUpOnTimeRateStatus.value == 'pending'
);

const { data: qcOnTimeRate, status: qcOnTimeRateStatus } = useCachedGetFetch(
  () =>
    `/order-item/qc-on-time-rate-info/${selectedStaff.value?.id ?? 0}/${focusDate.value.format('YYYY-MM-DD')}`,
  { watch: [selectedStaff, focusDate] }
);
const qcOnTimeRatePending = computed(
  () => qcOnTimeRateStatus.value == 'pending'
);

const { data: approvedRate, status: approvedRateStatus } = useCachedGetFetch(
  () =>
    `/staff-task/qc-rate-info/${selectedStaff.value?.id ?? 0}/${focusDate.value.format('YYYY-MM-DD')}`,
  { watch: [selectedStaff, focusDate] }
);
const approvedRatePending = computed(
  () => approvedRateStatus.value == 'pending'
);

const { data: nonReturnRate, status: nonReturnRateStatus } = useCachedGetFetch(
  () =>
    `/staff-task/non-return-rate-info/${selectedStaff.value?.id ?? 0}/${focusDate.value.format('YYYY-MM-DD')}`,
  { watch: [selectedStaff, focusDate] }
);
const nonReturnRatePending = computed(
  () => nonReturnRateStatus.value == 'pending'
);

const gradeLoading = computed(
  () =>
    onTimeRatePending.value ||
    touchUpOnTimeRatePending.value ||
    qcOnTimeRatePending.value ||
    approvedRatePending.value ||
    nonReturnRatePending.value
);

const { data: onTimeCommission, status: onTimeCommissionStatus } =
  useCachedGetFetch<{ total: number; totalCommission: number }>(
    () =>
      `/staff-task/task-commission/${selectedStaff.value?.id ?? 0}/${focusDate.value.format('YYYY-MM-DD')}`,
    { watch: [selectedStaff, focusDate] }
  );

const { data: earlyCommission, status: earlyCommissionStatus } =
  useCachedGetFetch<{ total: number; totalCommission: number }>(
    () =>
      `/staff-task/early-commission/${selectedStaff.value?.id ?? 0}/${focusDate.value.format('YYYY-MM-DD')}`,
    { watch: [selectedStaff, focusDate] }
  );

const { data: returnPenalty, status: returnPenaltyStatus } = useCachedGetFetch<{
  total: number;
  totalCommission: number;
}>(
  () =>
    `/staff-task-return-tracking/return-penalty/${selectedStaff.value?.id ?? 0}/${focusDate.value.format('YYYY-MM-DD')}`,
  { watch: [selectedStaff, focusDate] }
);

const { data: rejectPenalty, status: rejectPenaltyStatus } = useCachedGetFetch<{
  total: number;
  totalCommission: number;
}>(
  () =>
    `/qc-tracking/reject-penalty/${selectedStaff.value?.id ?? 0}/${focusDate.value.format('YYYY-MM-DD')}/${
      penaltyLimit.value
    }`,
  { watch: [selectedStaff, focusDate] }
);

const _onTimeRate = computed(
  () => ((onTimeRate.value?.rate ?? 100) * 25) / 100
);
const _touchUpOnTimeRate = computed(
  () => ((touchUpOnTimeRate.value?.rate ?? 100) * 25) / 100
);
const _qcOnTimeRate = computed(
  () => ((qcOnTimeRate.value?.rate ?? 100) * 20) / 100
);
const _approvedRate = computed(
  () => ((approvedRate.value?.rate ?? 100) * 20) / 100
);
const _nonReturnRate = computed(
  () => ((nonReturnRate.value?.rate ?? 100) * 10) / 100
);

const average = computed(() => {
  return _sum([
    _touchUpOnTimeRate.value,
    _onTimeRate.value,
    _approvedRate.value,
    _nonReturnRate.value,
    _qcOnTimeRate.value,
  ]);
});
const grade = computed(() =>
  grading.value?.find(
    x => average.value >= x.rangeFrom && average.value <= x.rangeTo
  )
);

const totalCommission = computed(
  () =>
    grade.value?.commision +
    (onTimeCommission.value?.totalCommission ?? 0) +
    ((earlyCommission.value?.totalCommission ?? 0) -
      (returnPenalty.value?.totalCommission ?? 0) -
      (rejectPenalty.value?.totalCommission ?? 0))
);
</script>
