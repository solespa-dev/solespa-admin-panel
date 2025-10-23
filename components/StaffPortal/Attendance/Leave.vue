<template>
  <StaffPortalPageBody class="c-attendance-leave">
    <CHContainer class="c-today-attendance font-weight-semibold text-body-2">
      <div class="d-flex align-center justify-space-between w-100 mb-1">
        <div>Available Annual Leave</div>
        <div class="mr-2">
          {{ annualLeaveBalance ?? '-' }}
          /
          {{ balance?.annualLeaveLimit ?? '-' }} d
        </div>
      </div>

      <div class="d-flex align-center justify-space-between w-100">
        <div>Available Paternity Leave</div>
        <div class="mr-2">
          {{ paternityLeaveBalance ?? '-' }}
          /
          {{ balance?.paternityLeaveLimit ?? '-' }} d
        </div>
      </div>
    </CHContainer>
    <CHContainer class="c-leave-application">
      <h3 class="font-weight-semibold">Your Application</h3>

      <CHButtonConfirm
        v-for="app in staffLeave"
        :disabled="!!app?.approvedAt || !!app?.rejectedAt"
        title="Cancel Application"
        description="Are you sure you want to cancel this application?"
        @confirm="handleCancel(app)"
      >
        <template #activator="{ props: activator }">
          <div
            class="py-3 d-flex align-center justify-space-between"
            v-bind="activator"
            v-ripple="!app?.approvedAt && !app?.rejectedAt"
          >
            <div class="d-flex flex-column">
              <div class="text-body-2 mb-1 font-weight-semibold">
                {{ app.type }}
              </div>
              <div
                class="text-caption text-truncate d-flex flex-wrap"
                style="text-transform: uppercase"
              >
                <div
                  v-for="(date, i) in _orderBy(
                    app.dates as StaffLeaveDateDTO[],
                    x => $dayjs(x.date).valueOf()
                  ).map(x => $dayjs(x?.date).format('DD.MM.YY (ddd)'))"
                >
                  {{ date }}
                  <span
                    v-if="i < (app.dates as StaffLeaveDateDTO[]).length - 1"
                    class="mr-1"
                    >,
                  </span>
                </div>
              </div>
              <div class="text-caption mt-1 d-flex" v-if="app.switchFrom">
                <div class="mr-1 font-weight-semibold">From:</div>
                <span style="text-transform: uppercase">
                  {{ $dayjs(app.switchFrom).format('DD.MM.YYYY (ddd)') }}
                </span>
              </div>
              <div class="text-caption mt-1 d-flex" v-if="app.startTime">
                <span style="text-transform: uppercase">
                  {{ app.startTime }} - {{ app.endTime }}
                </span>
              </div>
            </div>
            <CoreChip v-if="app?.approvedAt" type="success">Approved</CoreChip>
            <CoreChip v-else-if="app?.rejectedAt" type="error">
              Rejected
            </CoreChip>
            <CoreChip v-else type="pending">Pending</CoreChip>
          </div>
        </template>
      </CHButtonConfirm>
    </CHContainer>
    <CHContainer class="c-action mt-3 pt-0">
      <CHDialog button-style="width: 100%" button="Apply Leave">
        <StaffPortalAttendanceApplyLeaveForm
          :dateDisabledSelect
          :offdayOccupied
          :hoursApplied
          :annualLeaveBalance
          :paternityLeaveBalance
        />
      </CHDialog>
    </CHContainer>
  </StaffPortalPageBody>
</template>

<script setup lang="ts">
import type { StaffLeaveDateDTO, StaffLeaveDTO } from '@stealzone/shared';

const reg = useRefreshState('staff-leave');

const { data: staffLeave } = useCachedGetFetch<StaffLeaveDTO[]>(
  'staff-leave/staff-portal',
  { query: { limit: -1 }, watch: [reg.state] }
);

const { data: balance } = useCachedGetFetch<{
  annualLeaveLimit: number;
  totalAnnualLeave: number;
  paternityLeaveLimit: number;
  totalPaternityLeave: number;
}>('/staff-leave/staff-portal/balance', { watch: [reg.state] });

const annualLeaveBalance = computed(() => {
  return (
    (balance.value?.annualLeaveLimit ?? 0) -
    (balance.value?.totalAnnualLeave ?? 0)
  );
});
const paternityLeaveBalance = computed(() => {
  return (
    (balance.value?.paternityLeaveLimit ?? 0) -
    (balance.value?.totalPaternityLeave ?? 0)
  );
});

const dayjs = useDayjs();
const dateDisabledSelect = computed(() => {
  return staffLeave.value
    ?.filter(x => x?.rejectedAt == null && x.type != 'Hourly Leave')
    ?.map(x =>
      (x?.dates as StaffLeaveDateDTO[])?.map(y =>
        dayjs(y.date).format('YYYY-MM-DD')
      )
    )
    .flat(1)
    ?.filter(x => dayjs(x).isSame(dayjs(), 'year'));
});
const offdayOccupied = computed(() => {
  return staffLeave.value
    ?.filter(x => x?.rejectedAt == null)
    ?.map(x => dayjs(x?.switchFrom).format('YYYY-MM-DD'))
    .flat(1)
    ?.filter(x => dayjs(x).isSame(dayjs(), 'year'));
});

const toSlots = (startTime: string, endTime: string) => {
  const slots: string[] = [];

  let start = dayjs();
  startTime.split(':').forEach((x, i) => {
    if (i === 0) start = start.set('hour', +x);
    if (i === 1) start = start.set('minute', +x);
  });
  if (start.minute() !== 0) start = start.startOf('hour');

  let end = dayjs();
  endTime.split(':').forEach((x, i) => {
    if (i === 0) end = end.set('hour', +x);
    if (i === 1) end = end.set('minute', +x);
  });
  if (end.minute() !== 0) end = end.startOf('hour').add(1, 'hour');

  while (start.isBefore(end) && start.format('h A') !== end.format('h A')) {
    const next = start.add(1, 'hour');
    slots.push(`${start.format('h A')} - ${next.format('h A')}`);
    start = next;
  }

  return slots;
};

const hoursApplied = computed(() => {
  return Object.fromEntries(
    Object.entries(
      _groupBy(
        staffLeave.value?.filter(
          x =>
            x?.rejectedAt == null &&
            x.type == 'Hourly Leave' &&
            dayjs((x.dates as StaffLeaveDateDTO[])[0].date).isSame(
              dayjs(),
              'year'
            )
        ),
        x => (x.dates as StaffLeaveDateDTO[])[0].date
      )
    ).map(x => [x[0], x[1].map(y => toSlots(y.startTime, y.endTime)).flat(1)])
  );
});

const stack = useStackState();

const handleCancel = async (app: StaffLeaveDTO) => {
  await useDeleteFetch(`/staff-leave/${app.id}`);
  stack.pop();
  reg.refresh();
};
</script>

<style lang="scss" scoped>
.c-attendance-leave {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin-bottom: 15px;

  .c-today-attendance {
    padding-top: 15px;
    padding-bottom: 15px;
    border-bottom: 1px solid $grey-color;
  }
  .c-leave-application {
    display: flex;
    flex-direction: column;
    overflow: auto;
    height: 100%;
    padding-top: 15px;
  }
  .c-action {
    padding-bottom: 20px;
  }
}
</style>
