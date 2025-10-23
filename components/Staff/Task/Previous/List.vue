<template>
  <div class="c-list">
    <div class="body-2 d-flex justify-center align-center h-100" v-if="pending">
      <v-progress-circular
        :size="32"
        :width="2"
        color="primary"
        indeterminate
      />
    </div>
    <div
      class="body-2 d-flex justify-center align-center h-100"
      v-else-if="!pending && _isEmpty(_data)"
    >
      Empty
    </div>
    <div v-for="item in _data" :class="['item', { 'c-date': _isString(item) }]">
      <div v-if="_isString(item)" class="text-body-2 font-weight-semibold">
        {{ item }}
      </div>
      <StaffTaskPreviousItem v-else :id="item.id" :task="item" />
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  staff: Object,
  cKey: { type: String, required: true },
  excludeIncomplete: Boolean,
});

const dayjs = useDayjs();

const reg = useRefreshState('staff-task');

const { start, end } = useCalendar(props.cKey);

const { data, status } = useCachedGetFetch(
  `staff-task/previous/complete/${props.staff?.id}`,
  {
    query: () => ({
      start: start.value?.format('YYYY-MM-DD'),
      end: end.value?.format('YYYY-MM-DD'),
      excludeIncomplete: props.excludeIncomplete,
    }),
    watch: [reg.state, start, () => props.excludeIncomplete],
  } as FetchOptions<any>
);

const pending = computed(() => status.value == 'pending');

const _data = computed(() => {
  const group = _groupBy(data.value ?? [], x =>
    dayjs(x.completedAt ?? x.estEndedAt).format('ddd - DD.MM.YYYY')
  );
  let arr: any[] = [];
  for (const [date, tasks] of Object.entries(group)) {
    arr.push(date == dayjs().format('ddd - DD.MM.YYYY') ? 'Today' : date);
    arr = [...arr, ..._flatten(tasks)];
  }
  return arr;
});

const handleNext = () => {};
</script>

<style lang="scss" scoped>
.c-list {
  overflow: auto;
  flex: 1;
  outline: none;
}

.c-date {
  display: flex;
  justify-content: center;
  min-height: 30px;
  background-color: $primary-light-color;
  color: $primary-color;
  border-radius: 8px;
  align-items: center;
  line-height: 100%;
  position: sticky;
  top: 0;
  z-index: 1000;
}

.item {
  &:last-child {
    .c-task-bar {
      border-bottom: none;
    }
  }
}
</style>
