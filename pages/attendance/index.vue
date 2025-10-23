<template>
  <div class="d-flex h-100 w-100">
    <div
      :class="[
        'h-100 overflow-hidden d-flex flex-column w-100',
        { 'pr-4': !smAndDown },
      ]"
      v-if="!isIpadPermission || smAndDown"
    >
      <div class="d-flex w-100 justify-space-between" v-if="smAndDown">
        <AttendanceSideTab v-model="tab" />
        <CHButton
          @click="showCalendar = !showCalendar"
          v-if="!isIpadPermission"
        >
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
      <CHCard
        :class="[
          'pt-2 h-100 overflow-hidden d-flex flex-column',
          { 'has-tab': smAndDown },
        ]"
        v-else
      >
        <!-- <AttendanceTotalAttend :focusDate="start"></AttendanceTotalAttend> -->
        <div class="d-flex align-center text-primary mt-2 mb-4 mr-4">
          <div
            class="c-month-select text-primary w-100 overflow-x-auto gap-10 pl-2 pr-4"
          >
            <div
              v-for="m in months"
              @click="handleSelectMonth(m)"
              :class="['month-option', { 'bg-primary': selectedMonth == m }]"
              :id="m"
            >
              {{ m }}
            </div>
          </div>
          <v-divider vertical class="mr-2"></v-divider>
          <div
            :class="[
              'month-option white-nowrap px-6',
              { 'bg-primary': selectedMonth == dayjs().format('MMM YY') },
            ]"
            @click="handleSelectMonth(dayjs().format('MMM YY'))"
          >
            This Month
          </div>
          <v-menu
            :close-on-content-click="false"
            style="z-index: 100 !important"
          >
            <template v-slot:activator="{ props }">
              <v-btn
                flat
                icon
                size="x-small"
                v-bind="props"
                color="primary"
                class="ml-2"
              >
                <v-icon size="x-large">mdi-dots-horizontal</v-icon>
              </v-btn>
            </template>
            <v-list class="c-menu" density="compact">
              <v-list-item @click="handleExport" style="min-width: 140px">
                <div class="d-flex align-center">
                  <v-icon class="mr-3" size="18">mdi-table-arrow-right</v-icon>
                  <div class="body-1">Export Attendance</div>
                </div>
              </v-list-item>
              <v-list-item
                @click="handleExportLeaveOffday"
                style="min-width: 140px"
              >
                <div class="d-flex align-center">
                  <v-icon class="mr-3" size="18">mdi-table-arrow-right</v-icon>
                  <div class="body-1">Export Leave & Offday</div>
                </div>
              </v-list-item>
              <v-list-item
                @click="handleExportSummary"
                style="min-width: 140px"
              >
                <div class="d-flex align-center">
                  <v-icon class="mr-3" size="18">mdi-table-arrow-right</v-icon>
                  <div class="body-1">Export Summary</div>
                </div>
              </v-list-item>
            </v-list>
          </v-menu>
        </div>
        <AttendanceMatrics
          :staff="staffOptions"
          v-model="selectedMonth"
          :dates
          :dateAttendances
          :branchOffdayLib
          :attendanceSummary
        />
      </CHCard>
    </div>
    <AttendanceSide
      v-if="!smAndDown"
      :staff="staff"
      v-model:tab="tab"
      :style="[
        !isIpadPermission ? 'width: 25vw; min-width: 320px' : 'width:100%',
      ]"
    />
  </div>
  <CHDialog v-model="isDialogOpen" width="700">
    <AttendanceManageDateForm
      :item="editDate"
      :attendance="tab == 0"
      :offday="branchOffdayLib[editDate?.date?.format('DD-MM-YYYY')]"
      :staff="staffOptions"
    />
  </CHDialog>
</template>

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

const user = useUser();
const isIpadPermission = computed(
  () => user.value?.role?.attendancePermission == 'I'
);

const branch = useBranchConfig();

const showCalendar = ref(false);
const tab = ref(0);
const editDate = ref();

const { pKey } = usePage({ key: 'staff-attendance' });

const isDialogOpen = ref(false);

const todayDate = dayjs().format('DD-MM-YYYY');

const query = computed(() => ({
  target: { branch: { id: branch.value?.id } },
}));

const months = Array.from(Array(30).keys())?.map(x =>
  dayjs().subtract(23, 'month').add(x, 'month')?.format('MMM YY')
);

const selectedMonth = ref(dayjs().format('MMM YY'));

const dayInMonths = computed(() =>
  dayjs(`1 ${selectedMonth.value}`).daysInMonth()
);

const dates = computed(() => {
  return Array.from(Array(dayInMonths.value).keys())?.map(x =>
    dayjs(`1 ${selectedMonth.value}`).add(x, 'day')?.format('YYYY-MM-DD')
  );
});

const handleSelectMonth = (m: string) => {
  selectedMonth.value = m;
  const element = document.getElementById(m);
  element?.scrollIntoView({
    behavior: 'smooth',
    inline: 'center',
    block: 'nearest',
  });
};

const attendanceReg = useRefreshState('staff-attendance');
const { data: attendance } = useCachedGetFetch<
  {
    date: string;
    attendances: {
      staffId: number;
      name: string;
      attendedAt: string;
      checkedOutAt: string;
      isLate: boolean;
      isLeavingEarly: boolean;
    }[];
  }[]
>(
  () =>
    `/staff-attendance/month/${branch.value?.id}/${dayjs(`1 ${selectedMonth.value}`)?.format('YYYY-MM-DD')}`,
  { watch: [attendanceReg.state, selectedMonth] }
);

const leaveReg = useRefreshState('staff-leave');
const { data: leave } = useCachedGetFetch<StaffLeaveDTO[]>(
  () =>
    `/staff-leave/month/${branch.value?.id}/${dayjs(`1 ${selectedMonth.value}`)?.format('YYYY-MM-DD')}`,
  { watch: [leaveReg.state, selectedMonth] }
);

const branchOffdayReg = useRefreshState('branch-offday');
const { data: branchOffday } = useCachedGetFetch<BranchOffdayDTO[]>(
  () =>
    `/branch-offday/month/${branch.value?.id}/${dayjs(`1 ${selectedMonth.value}`)?.format('YYYY-MM-DD')}`,
  { watch: [branchOffdayReg.state, selectedMonth] }
);

const branchOffdayLib = computed(() => {
  return _keyBy(branchOffday.value, x => dayjs(x.date).format('YYYY-MM-DD'));
});

const switchFromLib = computed(() =>
  _groupBy(
    (leave.value ?? [])?.filter(x => x.switchFrom),
    x => dayjs(x.switchFrom).format('DD-MM-YYYY')
  )
);
const leaveLib = computed(() => {
  const lib: Record<
    string,
    Record<
      number,
      Partial<StaffLeaveDTO & { hourlyLeaveSlots: string[]; reasons: string[] }>
    >
  > = {};

  for (const x of leave.value ?? []) {
    for (const y of x.dates as StaffLeaveDTO[]) {
      lib[y.date] = lib[y.date] ?? {};
      if (x.type == 'Hourly Leave') {
        lib[y.date][x.staff.id!] = {
          ...(lib[y.date][x.staff.id!] ?? {}),
          ..._pick(x, ['id', 'type']),
        };
        lib[y.date][x.staff.id!].reasons = [
          ...(lib[y.date][x.staff.id!].reasons ?? []),
          x.reason,
        ];
        lib[y.date][x.staff.id!].hourlyLeaveSlots = [
          ...(lib[y.date][x.staff.id!].hourlyLeaveSlots ?? []),
          `${x.startTime} - ${x.endTime}`,
        ];
      } else {
        lib[y.date][x.staff.id!] = {
          ...(lib[y.date][x.staff.id!] ?? {}),
          ..._pick(x, ['id', 'type']),
        };
        lib[y.date][x.staff.id!].reasons = [
          ...(lib[y.date][x.staff.id!].reasons ?? []),
          x.reason,
        ];
      }
    }
  }

  return lib;
});

const todaySwitchFrom = computed(() => switchFromLib.value[todayDate] ?? []);
const todayLeave = computed(() => leaveLib.value[todayDate] ?? []);

const { data: staffOptions } = useCachedGetFetch<StaffDTO[]>(
  () => `/staff/attendance/${branch.value?.id}`
);

const reg = useRefreshState('staff-attendance');
const { data: attendanceSummary } = useCachedGetFetch<
  Record<string, Record<'absent' | 'attended' | 'late' | 'offdays', any>>
>(
  () =>
    `/staff-attendance/summary/${branch.value?.id}/monthly/${dayjs(`1 ${selectedMonth.value}`)?.format('YYYY-MM-DD')}`,
  { watch: [reg.state, selectedMonth] }
);

const todayStaffOptions = computed(() => {
  if (branchOffdayLib.value[todayDate]) return [];
  return staffOptions.value?.filter(
    y =>
      !y.offdays?.includes(dayjs().day() == 0 ? 7 : dayjs().day()) &&
      !todayLeave.value?.some(x => x.staff?.id == y.id)
  );
});

const staffOffdays = computed(() =>
  Object.fromEntries(
    staffOptions.value?.map(x => [
      x.id,
      dates.value.filter(y =>
        x.offdays.includes(dayjs(y).day() == 0 ? 7 : dayjs(y).day())
      ),
    ]) ?? []
  )
);

const _switchFromLib = computed(() => {
  const staff: Record<number, string[]> = {};

  for (const x of (leave.value ?? [])?.filter(x => x.switchFrom)) {
    staff[x.staff.id!] = [
      ...(staff[x.staff.id!] ?? []),
      dayjs(x.switchFrom).format('YYYY-MM-DD'),
    ];
  }

  return staff;
});

const _attendance = computed(() =>
  Object.fromEntries(
    attendance.value?.map(x => [
      x.date,
      Object.fromEntries(x.attendances?.map(y => [y.staffId, y])),
    ]) ?? []
  )
);

const dateAttendances = computed(() => {
  return Object.fromEntries(
    dates.value?.map(x => {
      const atd = _attendance.value ? _attendance.value[x] : {};

      return [
        x,
        Object.fromEntries(
          staffOptions.value?.map(y => {
            let payload: {
              type: 'N' | 'O' | 'AB' | 'AT' | 'S' | 'B' | 'I' | 'L';
              attendance?: any;
              leave?: any;
              isHourlyLeave?: boolean;
            } = {
              type: (atd ?? {})[y.id!] ? 'AT' : 'N',
              attendance: (atd ?? {})[y.id!],
            };

            if (branchOffdayLib.value[x]) payload.type = 'B';

            const leave = (leaveLib.value[x] ?? {})[y.id!];
            if (
              dayjs(y.validStartFrom).startOf('day').isAfter(dayjs(x)) ||
              dayjs(y.validEndAt).endOf('day').isBefore(dayjs(x))
            )
              payload.type = 'I';
            else if (leave) {
              payload.type = 'L';
              payload.leave = leave;
              if (leave.type == 'Hourly Leave') payload.isHourlyLeave = true;
            } else if (staffOffdays.value[y.id!]?.includes(x)) {
              if (_switchFromLib.value[y.id!]?.includes(x)) payload.type = 'S';
              else payload.type = 'O';
            }

            if (
              !dayjs(x).isAfter(dayjs().startOf('day').subtract(1, 'second')) &&
              payload.type == 'N'
            ) {
              payload.type = 'AB';
            }

            return [y.id, payload];
          }) ?? []
        ),
      ];
    })
  );
});

const { exportCSV } = useCSV();
const loading = ref(false);
const handleExport = async () => {
  loading.value = true;

  const data: any[] = [];

  for (const [x, y] of Object.entries(dateAttendances.value)) {
    const row: Record<string, any> = { Date: x };
    for (const staff of staffOptions.value ?? []) {
      let text = '';
      if (y[staff.id!]?.attendance) {
        if (y[staff.id!]?.attendance?.attendedAt)
          text += dayjs(y[staff.id!]?.attendance?.attendedAt).format('HH:mm');

        if (y[staff.id!]?.attendance?.checkedOutAt)
          text += ` - ${dayjs(y[staff.id!]?.attendance?.checkedOutAt).format('HH:mm')}`;
        else text += ' - N/A';
      }
      row[staff.name ?? ''] = text;
    }
    data.push(row);
  }

  exportCSV(data, {
    filename: `${selectedMonth?.value.replaceAll(' ', '-')}-staff-attendance`,
  });

  loading.value = false;
};

const handleExportLeaveOffday = async () => {
  loading.value = true;

  const data: any[] = [];

  for (const [x, y] of Object.entries(dateAttendances.value)) {
    const row: Record<string, any> = { Date: x };
    for (const staff of staffOptions.value ?? []) {
      let text = '';
      if (y[staff.id!]?.leave)
        text += `${y[staff.id!]?.leave?.type} ${y[staff.id!]?.leave?.type == 'Hourly Leave' ? `${y[staff.id!]?.leave?.startTime} - ${y[staff.id!]?.leave?.endTime}` : ''} - ${y[staff.id!]?.leave?.reason}`;
      if (y[staff.id!]?.type == 'O') text += ' (Offday)';
      if (y[staff.id!]?.type == 'B') text += ' (Branch Offday)';

      row[staff.name ?? ''] = text;
    }
    data.push(row);
  }

  exportCSV(data, {
    filename: `${selectedMonth?.value.replaceAll(' ', '-')}-staff-leave`,
  });

  loading.value = false;
};

const handleExportSummary = async () => {
  loading.value = true;

  const data: any[] = [];

  for (const [x, y] of Object.entries(attendanceSummary.value ?? {})) {
    const row: Record<string, any> = {};
    row.staff = x;
    row.absent = y.absent;
    row.attended = y.attended;
    row.late = y.late;
    row.staff_offday = y?.offdays?.offdays?.staffOffday ?? 0;
    row.branch_offday = y?.offdays?.offdays?.branchOffday ?? 0;
    row.leave = y?.offdays?.offdays?.leave ?? 0;
    row.total_day =
      Number(y.absent ?? 0) +
      Number(y.attended ?? 0) +
      Number(y.late ?? 0) +
      Number(y.offdays?.offdays?.staffOffday ?? 0) +
      Number(y.offdays?.offdays?.branchOffday ?? 0) +
      Number(y.offdays?.offdays?.leave ?? 0);

    data.push(row);
  }

  exportCSV(data, {
    filename: `${selectedMonth?.value.replaceAll(' ', '-')}-attendance-summary`,
  });

  loading.value = false;
};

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
</script>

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

.c-month-select {
  display: flex;
}

.month-option {
  min-width: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 150px;
  border: 1px solid $primary-color;
  padding: 2px 8px;
  cursor: pointer;
  user-select: none;
}
</style>
