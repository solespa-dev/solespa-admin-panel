<template>
  <div class="calendar">
    <CHCalendar :cKey>
      <template #action-bar-prepend>
        <div class="c-action">
          <div :class="['prepend', { 'pl-5 mt-2': isMobile }]">
            <div>Schedule for</div>
            <CHInputSelect
              v-model="staff"
              :options="props.staffOptions"
              hide-details
              menu-icon="mdi-chevron-down"
              density="compact"
              variant="plain"
            />
          </div>
        </div>
      </template>
      <template #header-menu="{ items }">
        <StaffTaskCurrentHeaderCard :items />
      </template>
      <template #month-event="{ event, date }">
        <StaffTaskCurrentBlockTimeMonthEvent
          v-if="event.isBlockTime"
          :event
          :staffOptions
        />
        <StaffTaskCurrentMonthEvent v-else :event :date :staffOptions />
      </template>
      <template #week-header-append="{ date }">
        <CHDialog>
          <template #activator="{ props: activator }">
            <v-btn v-bind="activator" size="32" icon flat variant="text">
              <v-icon size="sm">mdi-block-helper</v-icon>
            </v-btn>
          </template>
          <StaffTaskBlockTimeForm
            :defaultValue="{
              date: date.format('YYYY-MM-DD'),
              staff,
            }"
          />
        </CHDialog>
      </template>
      <template #week-event="{ event }">
        <StaffTaskCurrentBlockTimeEvent
          v-if="event.isBlockTime"
          :event
          :staffOptions
        />
        <StaffTaskCurrentWeekEvent v-else :event :staffOptions />
      </template>
    </CHCalendar>
  </div>
</template>

<style lang="scss" scoped>
.calendar {
  height: 100%;
  overflow-y: auto;
}
</style>

<script setup lang="ts">
import type { CalendarEvent } from '@chui/shared';
import type {
  BranchOffdayDTO,
  StaffDTO,
  StaffLeaveDTO,
  StaffTaskDTO,
  StaffWorkingHourDTO,
} from '@stealzone/shared';
import type { Dayjs } from 'dayjs';
import type { PropType } from 'vue';

const props = defineProps({
  staffOptions: { type: Array as PropType<StaffDTO[]>, default: [] },
});

const { width } = useMediaQuery();
const branch = useBranchConfig();
const staff = useCookieState('schedule-staff');

watch(
  () => props.staffOptions,
  x => {
    if (_isEmpty(staff.value)) staff.value = x[0];
  },
  { immediate: true }
);

const dayjs = useDayjs();
const weeklyCalendarInterval = useWeeklyCalendarIntervalConfig();
const leaveReg = useRefreshState('staff-leave');

const focusDate = ref(dayjs());

const { cKey, events, backgroundEvents, start, end } = useCalendar(
  'staff-task',
  {
    intervalStart: weeklyCalendarInterval.value.intervalStart,
    intervalEnd: weeklyCalendarInterval.value.intervalEnd,
    intervalDuration: 5,
  }
);

const reg = useRefreshState('staff-task');
const blockTimeReg = useRefreshState('schedule-block-time');
const { data: staffTask } = useCachedGetFetch<StaffTaskDTO[]>(`staff-task`, {
  query: () => ({
    filter: {
      staff: { id: staff.value?.id },
      start: start.value.format('YYYY-MM-DD'),
      end: end.value.format('YYYY-MM-DD'),
    },
  }),
  watch: [reg.state, blockTimeReg.state, staff, start, end],
});

const { data: staffWorkingHour } = useCachedGetFetch<StaffWorkingHourDTO[]>(
  `staff-working-hour`,
  {
    query: () => ({
      filter: { staffWorkingHourGroup: { staff: { id: staff.value?.id } } },
    }),
    watch: [staff],
  }
);

watch(staffTask, x => {
  const toCalendarEvent = (y: any): CalendarEvent => ({
    ...y,
    start: dayjs(y.estStartedAt),
    end: dayjs(y.estEndedAt),
  });
  events.value = x?.map(toCalendarEvent) ?? [];
});

const { data: leave } = useCachedGetFetch<StaffLeaveDTO[]>(
  () => `/staff-leave/month/${branch.value?.id}/${focusDate.value?.toDate()}`,
  { watch: [leaveReg.state] }
);

const isMobile = computed(() => width.value < 756);
const leaveLib = computed(() =>
  _orderBy(
    (leave.value ?? [])?.filter(
      x =>
        (x.switchFrom
          ? dayjs(x.switchFrom).isBetween(start.value, end.value)
          : true) &&
        dayjs(x.date).isBetween(start.value, end.value) &&
        x.staff?.id == staff.value?.id
    ),
    x => x.type == 'Offday Switching'
  )
);

const branchOffdayReg = useRefreshState('branch-offday');
const { data: branchOffday } = useCachedGetFetch<BranchOffdayDTO[]>(
  () => `/branch-offday/month/${branch.value?.id}/${focusDate.value?.toDate()}`,
  { watch: [branchOffdayReg.state] }
);
const branchOffdayLib = computed(() => {
  return _keyBy(branchOffday.value, x => dayjs(x.date).format('YYYY-MM-DD'));
});

watch([staffWorkingHour, start, leave], ([staffWorkingHours]) => {
  const func = (
    x: StaffWorkingHourDTO,
    [id, date]: [number | string, Dayjs]
  ): CalendarEvent | undefined => {
    let start: Dayjs;
    let end: Dayjs;

    const dateString = date?.format('YYYY-MM-DD');

    if (
      branchOffdayLib.value[dateString] ||
      staff.value.offdays?.includes(date?.day())
    )
      return undefined;

    if (x.startedAt && x.endedAt) {
      const startTime = x.startedAt?.split(':');
      start = date.clone().hour(+startTime[0]).minute(+startTime[1]);
      const endTime = x.endedAt?.split(':');
      end = date.clone().hour(+endTime[0]).minute(+endTime[1]);

      if (dayjs(end).diff(dayjs(start)) == 0) return undefined;

      if (start && end) return { start, end };
    }
  };

  backgroundEvents.value = [];

  const dates = new Array(7).fill(0).map((_, i) => start.value.weekday(i));
  for (const wh of staffWorkingHours ?? []) {
    const dateSelected = (wh.days ?? []).map((i: { id?: number } | number) => {
      return [wh.id, dates[+(i?.id ?? i) - 1]];
    }) as [number | string, Dayjs][];

    for (const ds of dateSelected) {
      const value = func(wh, ds);
      if (value) backgroundEvents.value.push(value);
    }
  }

  for (const leave of leaveLib.value) {
    console.log(leave);
    console.log(backgroundEvents.value);
    if (leave.type == 'Offday Switching') {
      const from = backgroundEvents.value.filter(x =>
        x.start.isSame(leave.date, 'day')
      );

      for (const f of from) {
        backgroundEvents.value.push({
          ...f,
          start: dayjs(leave.switchFrom)
            .hour(f.start.hour())
            .minute(f.start.minute())
            .second(f.start.second()),
          end: dayjs(leave.switchFrom)
            .hour(f.end.hour())
            .minute(f.end.minute())
            .second(f.end.second()),
        });
      }
    }

    backgroundEvents.value = backgroundEvents.value.filter(
      x => !x.start.isSame(leave.date, 'day')
    );
  }
});
</script>
