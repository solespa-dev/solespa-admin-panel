<template>
  <CHCard>
    <CHForm :pKey h-fit-content>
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
          color="error"
          text="Delete"
          variant="tonal"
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

const pKey = 'schedule-block-time';
const { form, setForm, reset, isUpdate } = useForm<ScheduleBlockTimeDTO>(
  pKey,
  pKey,
  {},
  { preferences: { title: 'Block Time' } }
);

watch(
  () => props.defaultValue,
  x => {
    if (x)
      setForm({
        ...x,
        startedAt: dayjs().startOf('day'),
        endedAt: dayjs().endOf('day'),
      });
  },
  { immediate: true }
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
