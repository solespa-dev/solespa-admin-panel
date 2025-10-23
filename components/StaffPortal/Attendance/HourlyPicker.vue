<template>
  <div class="select-grid">
    <CHButton
      :color="_value.includes(opt) ? 'primary' : 'primaryLight'"
      :disabled="(hoursApplied[date] ?? []).includes(opt)"
      v-for="opt in hourlyOptions"
      @click="handleSelect(opt)"
      :key="opt"
    >
      {{ opt }}
    </CHButton>
  </div>
</template>

<script lang="ts" setup>
import type { StaffWorkingHourDTO } from '@stealzone/shared';

const props = defineProps({
  date: { type: String, required: true },
  hoursApplied: {
    type: Object as PropType<Record<string, string[]>>,
    default: () => ({}),
  },
});

const dayjs = useDayjs();

const startTime = defineModel<string>('start');
const endTime = defineModel<string>('end');

const toTime = (time: string) => {
  const timeSplit = time.split(' ');
  const _date = dayjs(props.date).set(
    'hour',
    +timeSplit[0] + (timeSplit[1] == 'PM' && timeSplit[0] != '12' ? 12 : 0)
  );

  return _date.format('HH:mm');
};

const _value = computed({
  get() {
    if (startTime.value == null || endTime.value == null) return [];

    const startSplit = startTime.value.split(':');
    const endSplit = endTime.value.split(':');

    const start = dayjs()
      .set('hour', +startSplit[0])
      .set('minute', +startSplit[1])
      .format('h A');
    const end = dayjs()
      .set('hour', +endSplit[0])
      .set('minute', +endSplit[1])
      .format('h A');

    const index1 = hourlyOptions.value.findIndex(x => x.startsWith(start));
    const index2 = hourlyOptions.value.findIndex(x => x.endsWith(end));
    return hourlyOptions.value.slice(index1, index2 + 1);
  },
  set(x) {
    if (_isEmpty(x)) return;
    startTime.value = toTime(x[0].split(' - ')[0]);
    endTime.value = toTime(x[x.length - 1].split(' - ')[1]);
  },
});

watch(
  () => props.date,
  () => (_value.value = [])
);

const handleSelect = (opts: string) => {
  if (_value.value.length == 1) {
    const index1 = hourlyOptions.value.findIndex(x => x == _value.value[0]);
    const index2 = hourlyOptions.value.findIndex(x => x == opts);
    if (index1 > index2)
      _value.value = hourlyOptions.value.slice(index2, index1 + 1);
    else _value.value = hourlyOptions.value.slice(index1, index2 + 1);
  } else _value.value = [opts];
};

// const { data: workingHours } = useCachedGetFetch<StaffWorkingHourDTO[]>(
//   () => `/staff-working-hour/staff-portal/${props.date}`,
//   { watch: [() => props.date] }
// );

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

const hourlyOptions = computed(() => {
  // if (_isEmpty(workingHours.value)) return [];

  // const slots = workingHours.value!.map(wh =>
  //   toSlots(wh.startedAt, wh.endedAt)
  // );

  return toSlots('12:00', '21:00');
});
</script>

<style lang="scss" scoped>
.select-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px 5px;
}
</style>
