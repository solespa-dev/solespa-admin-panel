<template>
  <CHCard>
    <CHForm :ch-key="pKey" h-fit-content>
      <v-col cols="12" class="col">
        <CHInputSelect
          v-model="form.staff"
          label="Staff"
          :useOptions="useWorkingHourStaffOptions"
          required
        />
      </v-col>
      <v-col cols="12" class="px-0 col">
        <CHInputDatePicker v-model="form.date" label="Date" required />
      </v-col>
      <v-col cols="12" class="px-0 col">
        <CHInputTimePicker
          v-model="startTime"
          label="Start At"
          required
          :max="endTime"
        />
      </v-col>
      <v-col cols="12" class="px-0 col">
        <CHInputTimePicker
          v-model="endTime"
          label="End At"
          required
          :min="startTime"
        />
      </v-col>

      <template #footer-prepend>
        <CHButtonConfirm
          v-if="form.id"
          @success="stack.pop"
          :deleteUrl="`schedule-block-time/${form.id}`"
          button="Delete"
          button-color="error"
          button-variant="tonal"
        />
      </template>
    </CHForm>
  </CHCard>
</template>
<script setup lang="ts">
import type { ScheduleBlockTimeDTO } from '@stealzone/shared';

const props = defineProps({
  defaultValue: Object as PropType<Partial<ScheduleBlockTimeDTO>>,
});

const dayjs = useDayjs();

const weeklyCalendarInterval = useWeeklyCalendarIntervalConfig();

const pKey = 'schedule-block-time';
const { form, setForm, reset, isUpdate } = useForm<ScheduleBlockTimeDTO>({
  key: pKey,
  url: pKey,
  defaultValue: {
    date: dayjs().format('YYYY-MM-DD'),
    startedAt: dayjs()
      .startOf('day')
      .add(weeklyCalendarInterval.value.intervalStart, 'hour'),
    endedAt: dayjs()
      .startOf('day')
      .add(weeklyCalendarInterval.value.intervalEnd, 'hour'),
  },
  appearance: { header: { title: 'Block Time' } },
});

watch(
  () => props.defaultValue,
  x => {
    console.log(x);
    if (x)
      setForm({
        ...x,
        date: dayjs(x.date).format('YYYY-MM-DD'),
        startedAt:
          x?.estStartedAt ??
          dayjs()
            .startOf('day')
            .add(weeklyCalendarInterval.value.intervalStart, 'hour'),
        endedAt:
          x?.estEndedAt ??
          dayjs()
            .startOf('day')
            .add(weeklyCalendarInterval.value.intervalEnd, 'hour'),
      });
  },
  { deep: true, immediate: true }
);

const startTime = computed({
  get: () => dayjs(form.value.startedAt).format('HH:mm'),
  set: x => {
    form.value.startedAt = dayjs(`${form.value.date} ${x}`).toDate();
  },
});

const endTime = computed({
  get: () => dayjs(form.value.endedAt).format('HH:mm'),
  set: x => {
    form.value.endedAt = dayjs(`${form.value.date} ${x}`).toDate();
  },
});

const stack = useStackState();
</script>
