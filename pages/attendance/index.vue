<template>
  <CHPage :pKey hide-header right-page-width="25vw">
    <div
      :class="[
        'h-100 overflow-hidden d-flex flex-column',
        { 'pr-4': !smAndDown },
      ]"
    >
      <div class="d-flex w-100 justify-space-between" v-if="smAndDown">
        <AttendanceSideTab v-model="tab" />
        <CHButton @click="showCalendar = !showCalendar">
          <v-icon>
            mdi-{{
              showCalendar ? 'list-box-outline' : 'calendar-search-outline'
            }}
          </v-icon>
        </CHButton>
      </div>
      <AttendanceSide
        :staff
        v-model:tab="tab"
        v-model:calendar="showCalendar"
        v-if="smAndDown && !showCalendar"
      />
      <CHCard :class="['pt-2 h-100', { 'has-tab': smAndDown }]" v-else>
        <CHCalendar :cKey @click:month-date="handleOpenDialog">
          <template #subheader>
            <AttendanceTotalAttend :focusDate="start"></AttendanceTotalAttend>
          </template>
          <template #month-event="{ event }">
            <div v-if="event?.holiday" class="holiday body-1">Holiday</div>
            <AttendanceMonthEvent v-else :event="event" />
          </template>
        </CHCalendar>
      </CHCard>
    </div>
    <template #right-sub-page v-if="!smAndDown">
      <AttendanceSide :staff="staff" v-model:tab="tab" />
    </template>
  </CHPage>
  <CHDialog v-model="isDialogOpen" width="700">
    <AttendanceManageDateForm
      :item="editDate"
      :attendance="tab == 0"
      :offday="branchOffdayLib[editDate?.date?.format('DD-MM-YYYY')]"
      :staff="staffOptions"
    />
  </CHDialog>
</template>
<style lang="scss" scoped>
.has-tab {
  border-top-left-radius: unset !important;
}
.holiday {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 9svh;
  background-color: $warning-color;
  border: 1px solid $warning-dark-color;
  font-weight: 700;
  border-radius: 10px;
}
</style>

<script setup lang="ts">
import type {
  BranchOffdayDTO,
  StaffAttendanceDTO,
  StaffDTO,
  StaffLeaveDTO,
} from '@stealzone/shared';
import type { Dayjs } from 'dayjs';

useHead({ title: 'Attendance' });
const dayjs = useDayjs();
const { smAndDown } = useMediaQuery();

const branch = useCookieState('branch');

const showCalendar = ref(false);
const tab = ref(0);
const editDate = ref();

const { pKey } = usePage('staff-attendance', {});
const { cKey, events, isMonth, start } = useCalendar('attendance-calendar', {
  isMonth: true,
  hideSwitcher: true,
});

const isDialogOpen = ref(false);

const todayDate = dayjs().format('DD-MM-YYYY');

const query = computed(() => ({
  target: { branch: { id: branch.value?.id } },
}));

const attendanceReg = useRefreshState('staff-attendance');
const { data: attendance } = useCachedGetFetch<StaffAttendanceDTO[]>(
  () =>
    `/staff-attendance/month/${branch.value?.id}/${start.value?.format('YYYY-MM-DD')}`,
  { watch: [attendanceReg.state, start] }
);

const leaveReg = useRefreshState('staff-leave');
const { data: leave } = useCachedGetFetch<StaffLeaveDTO[]>(
  () =>
    `/staff-leave/month/${branch.value?.id}/${start.value?.format('YYYY-MM-DD')}`,
  { watch: [leaveReg.state, start] }
);

const branchOffdayReg = useRefreshState('branch-offday');
const { data: branchOffday } = useCachedGetFetch<BranchOffdayDTO[]>(
  () =>
    `/branch-offday/month/${branch.value?.id}/${start.value?.format('YYYY-MM-DD')}`,
  { watch: [branchOffdayReg.state, start] }
);

const branchOffdayLib = computed(() => {
  return _keyBy(branchOffday.value, x => dayjs(x.date).format('DD-MM-YYYY'));
});

const switchFromLib = computed(() =>
  _groupBy(
    (leave.value ?? [])?.filter(x => x.switchFrom),
    x => dayjs(x.switchFrom).format('DD-MM-YYYY')
  )
);
const leaveLib = computed(() =>
  _groupBy(leave.value, x => dayjs(x.date).format('DD-MM-YYYY'))
);

const todaySwitchFrom = computed(() => switchFromLib.value[todayDate] ?? []);
const todayLeave = computed(() => leaveLib.value[todayDate] ?? []);

const { data: staffOptions } = useCachedGetFetch<StaffDTO[]>(
  () => `/staff/attendance/${branch.value?.id}`
);

const todayStaffOptions = computed(() => {
  if (branchOffdayLib.value[todayDate]) return [];
  return staffOptions.value?.filter(
    y =>
      !y.offdays?.includes(dayjs().day() == 0 ? 7 : dayjs().day()) &&
      !todayLeave.value?.some(x => x.staff?.id == y.id)
  );
});

const _filterValidity = (y: StaffDTO, d: Dayjs) => {
  return (
    d
      .startOf('day')
      .add(1, 'hour')
      .isAfter(dayjs(y.validStartFrom).startOf('day')) &&
    (y.validEndAt
      ? d
          .endOf('day')
          .subtract(1, 'hour')
          .isBefore(dayjs(y.validEndAt).endOf('day'))
      : true)
  );
};

const staff = computed(() =>
  [
    ...(todayStaffOptions.value ?? []),
    ...todaySwitchFrom.value.map(x => x.staff),
  ]?.filter(y => _filterValidity(y, dayjs()))
);

const monthlyAttendance = computed(() =>
  _groupBy(attendance.value, x => dayjs(x.attendedAt).format('DD-MM-YYYY'))
);

const handleOpenDialog = x => {
  isDialogOpen.value = true;
  editDate.value = x;
};

watchEffect(() => {
  if (tab.value == 1) {
    events.value = [];

    for (const x of (leave.value ?? [])?.filter(
      x =>
        branchOffdayLib.value[dayjs(x.date).format('DD-MM-YYYY')] == undefined
    )) {
      events.value.push({
        ..._pick(x, ['staff', 'type']),
        start: dayjs(x.date),
        end: dayjs(x.date),
      });
    }

    for (const x of Array.from(Array(start.value.daysInMonth()).keys())) {
      const day = start.value.set('date', x + 1).day();
      const date = start.value.date(x + 1).format('DD-MM-YYYY');
      const switchFrom = switchFromLib.value[date];

      if (branchOffdayLib.value[date]) return [];

      for (const y of (staffOptions.value ?? [])?.filter(
        y =>
          _filterValidity(y, start.value.date(x + 1)) &&
          y.offdays?.includes(day) &&
          !(switchFrom ?? [])?.some(z => z.staff?.id == y.id)
      )) {
        events.value.push({
          staff: y,
          type: 'Offday Switching',
          start: start.value.date(x + 1),
          end: start.value.date(x + 1),
        });
      }
    }

    for (const x of branchOffday.value ?? []) {
      events.value.push({
        holiday: true,
        start: dayjs(x.date),
        end: dayjs(x.date),
      });
    }
  } else {
    events.value = [];
    for (const x of Array.from(Array(start.value.daysInMonth()).keys())) {
      const day = start.value.set('date', x + 1).day();
      const date = start.value.date(x + 1).format('DD-MM-YYYY');
      const dateAttendance = monthlyAttendance.value[date];
      const dateLeave = leaveLib.value[date];
      const switchFrom = switchFromLib.value[date] ?? [];

      if (branchOffdayLib.value[date])
        events.value.push({
          start: start.value.date(x + 1),
          end: start.value.date(x + 1),
          holiday: true,
        });
      else {
        for (const y of [
          ...(staffOptions.value ?? [])?.filter(
            y =>
              !y.offdays?.includes(day == 0 ? 7 : day) &&
              !dateLeave?.some(x => x.staff?.id == y.id)
          ),
          ...switchFrom.map(x => x.staff),
        ]?.filter(y => _filterValidity(y, start.value.date(x + 1)))) {
          const staffAttendance = (dateAttendance ?? []).find(
            x => x?.staff?.id == y?.id
          );
          events.value.push({
            staff: y,
            start: start.value.date(x + 1),
            end: start.value.date(x + 1),
            attendedAt: staffAttendance?.attendedAt,
            isLate: staffAttendance?.isLate,
            isAttended: staffAttendance != undefined,
            isAbsent:
              staffAttendance == undefined &&
              start.value.date(x + 1).isBefore(dayjs().startOf('date')),
          });
        }
      }
    }
  }
});
</script>
