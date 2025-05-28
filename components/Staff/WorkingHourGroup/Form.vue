<template>
  <CHCard>
    <CHForm :ch-key="pKey" h-fit-content>
      <v-col cols="12" md="9">
        <CHCalendar :cKey @click:event="handleSelectEvent"></CHCalendar>
      </v-col>
      <v-col cols="12" md="3">
        <CHInputText
          v-model="form.name"
          label="Working Hour Template Name"
          required
        />
        <div v-if="selectedIndex > -1" class="mb-4">
          <div class="d-flex gap-8 font-weight-semibold mb-4">
            <v-btn
              v-if="isUpdate"
              @click="selectedIds = []"
              icon="mdi-chevron-left"
              flat
              size="sm"
              variant="text"
            />
            <div>{{ isUpdate ? 'Edit' : 'Add' }} Time Slot</div>
          </div>
          <v-row dense>
            <v-col cols="12">
              <CHInputSelect
                v-model="form.staffWorkingHour[selectedIndex].days"
                label="Days"
                :options="dayOptions"
                required
                multiple
                :return-object="false"
              />
            </v-col>
            <v-col cols="12">
              <CHInputTimePicker
                v-model="form.staffWorkingHour[selectedIndex].startedAt"
                label="Start At"
                required
                :max="
                  getMinTime(
                    form.staffWorkingHour[selectedIndex].endedAt,
                    maxTime
                  )
                "
                :min="minTime"
              />
            </v-col>
            <v-col cols="12">
              <CHInputTimePicker
                v-model="form.staffWorkingHour[selectedIndex].endedAt"
                label="End At"
                required
                :min="
                  getMaxTime(
                    form.staffWorkingHour[selectedIndex].startedAt,
                    minTime
                  )
                "
                :max="maxTime"
              />
            </v-col>
            <v-col>
              <CHButton
                class="w-100"
                variant="tonal"
                color="error"
                @click="handleRemoveTimeSlot"
              >
                Remove
              </CHButton>
            </v-col>
          </v-row>
        </div>

        <v-divider class="mb-4"></v-divider>
        <CHButton class="w-100" @click="handleAddTimeSlot">
          Add New Time Slot
        </CHButton>
      </v-col>

      <template #footer-prepend>
        <div class="d-flex gap-8">
          <CHButtonConfirm
            v-if="form.id"
            @success="stack.pop"
            :deleteUrl="`staff-working-hour-group/${form.id}`"
            button="Delete"
            button-color="error"
            button-variant="tonal"
          />
          <CHInputSwitch
            v-model="form.active"
            label="Active"
            hide-details
            density="comfortable"
          />
        </div>
      </template>
    </CHForm>
  </CHCard>
</template>
<script setup lang="ts">
import type { CalendarEvent } from '@chui/shared';
import type {
  StaffWorkingHourDTO,
  StaffWorkingHourGroupDTO,
} from '@stealzone/shared';
import type { Dayjs } from 'dayjs';

const minTime = ref('10:00');
const maxTime = ref('23:00');

const stack = useStackState();

const props = defineProps({ item: Object, fixedFields: [Object, String] });

const weeklyCalendarInterval = useWeeklyCalendarIntervalConfig();
const { cKey, selectedIds, events, start } = useCalendar('work-hour-group', {
  hideHeader: true,
  hideDate: true,
  hideIndicator: true,
  intervalStart: weeklyCalendarInterval.value.intervalStart,
  intervalEnd: weeklyCalendarInterval.value.intervalEnd,
  intervalDuration: 60,
});

const { data } = useCachedGetFetch<StaffWorkingHourDTO[]>(
  'staff-working-hour',
  {
    query: { filter: { staffWorkingHourGroup: { id: props.item?.id } } },
    watch: [() => props.item],
    blockFetch: () => props.item == undefined,
  }
);

const dayjs = useDayjs();

const pKey = 'staff-working-hour-group';
const { form, setForm, reset } = useForm<StaffWorkingHourGroupDTO>({
  key: pKey,
  url: pKey,
  defaultValue: { staffWorkingHour: [] },
  appearance: { header: { title: 'Working Hour Template' } },
});

const selectedIndex = computed(() =>
  form.value.staffWorkingHour?.findIndex(x => x.id == selectedIds.value[0])
);

watch(
  data,
  x => {
    if (props.item?.id) setForm({ ...props.item, staffWorkingHour: x });
    else reset();
  },
  { immediate: true }
);

watch(
  () => form.value.staffWorkingHour,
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

        if (start && end) return { ...x, start, end };
      }
    };

    events.value = [];

    for (const wh of x ?? []) {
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
  { immediate: true, deep: true }
);

const isUpdate = computed(() => !_isEmpty(selectedIds.value));

const getMinTime = (x: string, y: string) =>
  parseInt(x) > parseInt(y) ? y : x;
const getMaxTime = (x: string, y: string) =>
  parseInt(x) < parseInt(y) ? y : x;

const handleSelectEvent = (e: any) => (selectedIds.value = [e.id]);

const counter = ref(10000000);

const handleAddTimeSlot = async () => {
  form.value.staffWorkingHour.push({
    id: ++counter.value,
    days: [1, 2, 3, 4, 5, 6, 7],
    startedAt: '12:00',
    endedAt: '14:00',
  });
  selectedIds.value = [counter.value];
};

const handleRemoveTimeSlot = async () => {
  form.value.staffWorkingHour = form.value.staffWorkingHour.filter(
    x => x.id != selectedIds.value[0]
  );
};
</script>

<style lang="scss" scoped>
.top {
  display: flex;
  flex-direction: column;
  border-bottom: 1px solid $grey-color;
}
.bottom {
  padding-top: 24px;
  gap: 12px;
  .subtitle {
    @extend .title-2;
    margin-bottom: 12px;
  }
}
</style>
