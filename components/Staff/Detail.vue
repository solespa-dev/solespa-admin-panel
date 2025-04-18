<template>
  <PersonDetailLayout>
    <template #top>
      <CHContainer>
        <v-row class="c-top" :dense="smAndDown">
          <v-col cols="12">
            <div class="d-flex justify-space-between align-center">
              <div class="c-identity">
                <div class="d-flex gap-10 align-center">
                  <v-btn
                    flat
                    size="28"
                    icon
                    @click="$emit('back')"
                    v-if="smAndDown"
                    variant="text"
                  >
                    <v-icon size="24">mdi-chevron-left</v-icon>
                  </v-btn>
                  <div class="name">
                    {{ data?.name }}
                  </div>
                </div>
                <!-- <CoreChip v-if="data?.isMember">Member</CoreChip> -->
              </div>

              <CHDialogButton text="Edit" width="1000">
                <StaffForm :item="data" @delete="value = null" />
              </CHDialogButton>
            </div>
          </v-col>

          <v-col cols="6" md="3">
            <PersonInfo label="Date of Birth">
              {{
                $dayjs(data?.person?.dob).local().format('DD.MM.YYYY') ?? '-'
              }}
            </PersonInfo>
          </v-col>
          <v-col cols="6" md="3">
            <PersonInfo label="Gender">
              {{ data?.person?.gender ?? '-' }}
            </PersonInfo>
          </v-col>
          <v-col cols="6" md="3">
            <PersonInfo label="Contact">
              {{ data?.person?.fullPhone ?? '-' }}
            </PersonInfo>
          </v-col>
          <v-col cols="6" md="3">
            <PersonInfo label="Email">
              {{ data?.person?.email ?? '-' }}
            </PersonInfo>
          </v-col>
          <v-col cols="12">
            <PersonInfo label="Address">
              {{ data?.person?.address?.shortAddress ?? '-' }}
            </PersonInfo>
          </v-col>
        </v-row>
      </CHContainer>
    </template>
    <CHContainer class="c-body">
      <div class="title-2 mb-2">
        Working Hour - {{ data?.staffWorkingHourGroup?.name ?? 'Empty' }}
      </div>
      <!-- <CoreDataCalendar
        v-bind="weeklyCalendarInterval"
        :data="data?.staffWorkingHourGroup?.staffWorkingHour ?? []"
        :useModel="useStaffWorkingHourModel"
        :transform="useEventTransform"
        :mappingTransform="mappingTransform"
        :internalDuration="60"
        :eventBuilder="[
          {
            items: data?.staffWorkingHourGroup?.staffWorkingHour ?? [],
            transform: useEventTransform,
          },
        ]"
        hideHeader
        hideDate
        hideIndicator=""
      /> -->
      <CHCalendar :cKey></CHCalendar>
    </CHContainer>
  </PersonDetailLayout>
</template>

<script setup lang="ts">
import type { CalendarEvent } from '@chui/shared';
import type { StaffDTO, StaffWorkingHourDTO } from '@stealzone/shared';
import type { Dayjs } from 'dayjs';

const { smAndDown } = useMediaQuery();
const weeklyCalendarInterval = useWeeklyCalendarIntervalConfig();
const dayjs = useDayjs();

const value = defineModel<StaffDTO>();

const reg = useRefreshState('staff');
const { data, refresh } = useCachedGetFetch<StaffDTO>(
  () => `/staff/one/${value.value?.id}`,
  { watch: [reg.state, () => value.value?.id] }
);

const { cKey, events, start } = useCalendar('staff-working-hour', {
  hideHeader: true,
  hideDate: true,
  intervalStart: weeklyCalendarInterval.value.intervalStart,
  intervalEnd: weeklyCalendarInterval.value.intervalEnd,
  intervalDuration: 30,
});

watch(
  data,
  x => {
    const func = (
      x: StaffWorkingHourDTO,
      [id, date]: [number | string, Dayjs]
    ): CalendarEvent | undefined => {
      let start: Dayjs;
      let end: Dayjs;

      if (x.startedAt && x.endedAt) {
        const startTime = x.startedAt?.split(':');
        start = date.clone().hour(+startTime[0]).minute(+startTime[1]);
        const endTime = x.endedAt?.split(':');
        end = date.clone().hour(+endTime[0]).minute(+endTime[1]);

        if (dayjs(end).diff(dayjs(start)) == 0) return undefined;

        if (start && end) return { start, end };
      }
    };

    events.value = [];

    for (const wh of x?.staffWorkingHourGroup?.staffWorkingHour ?? []) {
      const dates = new Array(7).fill(0).map((_, i) => start.value.weekday(i));

      const dateSelected = (wh.days ?? []).map(
        (i: { id?: number } | number) => {
          return [wh.id, dates[+(i?.id ?? i) - 1]];
        }
      ) as [number | string, Dayjs][];

      for (const ds of dateSelected) {
        const value = func(wh, ds);
        if (value) events.value.push(value);
      }
    }
  },
  { immediate: true }
);

const mappingTransform = (v: any[], transform: Function) => {
  return (v ?? []).map(x =>
    transform({
      ...x,
      days: x.days.filter(y => !data?.value?.offdays?.includes(y)),
    })
  );
};
</script>

<style lang="scss" scoped>
.c-top {
  .c-identity {
    display: flex;
    align-items: center;
    gap: 16px;
    .name {
      @extend .title-2;
    }
  }
}
.c-body-header {
  display: flex;
  justify-content: space-between;
  margin: 8px 0;
  .title {
  }
  .total {
  }
  b {
  }
}
.c-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow: auto;
  .c-order-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: $grey-color;
    border-radius: 16px;
    padding: 12px 20px;
    min-height: 120px;
    cursor: pointer;
    .prepend {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 100%;
      .prepend-top {
        .c-identity {
          .no {
            @extend .title-4;
          }
        }
      }
    }
    .append {
      @extend .title-4;
    }
  }
  .c-identity {
    .no {
    }
  }
}
</style>
