<template>
  <StaffPortalPageHeader @refresh="() => refresh(true)">
    Task History
  </StaffPortalPageHeader>

  <StaffPortalPageBody>
    <template #header>
      <CHCalendarHeader
        :cKey
        :weekDates="weekDates"
        :monthStartDate="monthStartDate"
        v-model:month-mode="isMonth"
        v-model:month-index="monthIndex"
        v-model:week-index="weekIndex"
        :mobile-break-point="530"
        class="mb-1"
      />
    </template>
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
    <div
      v-for="item in _data"
      :class="['item', { 'c-date': _isString(item) }]"
      v-else-if="!pending"
    >
      <div v-if="_isString(item)">{{ item }}</div>
      <StaffPortalTaskBar v-else :id="item.id" :task="item" />
    </div>
  </StaffPortalPageBody>
</template>

<script lang="ts" setup>
definePageMeta({ layout: 'staff-portal' });

const user = useUser();
const dayjs = useDayjs();
const isMonth = defineModel('isMonth', { type: Boolean, default: null });

const monthIndex = ref(dayjs().month());
const monthStartDate = ref(dayjs().month(monthIndex.value).startOf('month'));
watch(
  monthIndex,
  x => {
    monthStartDate.value = dayjs().month(x).startOf('month');
  },
  { immediate: true }
);

const { cKey, start, end } = useCalendar('staff-portal-task-history');


const reg = useRefreshState('staff-task');

const { data, status, refresh } = useCachedGetFetch(
  `staff-task/previous/complete/${user?.value?.id}`,
  {
    query: () => ({
      start: dayjs(start.value).format('YYYY-MM-DD'),
      end: dayjs(end.value).format('YYYY-MM-DD'),
    }),
    watch: [reg.state, start, end],
  } as FetchOptions<any>
);
const pending = computed(() => status.value == 'pending');

const _data = computed(() => {
  const group = _groupBy(data.value ?? [], x =>
    dayjs(x.estStartedAt).format('ddd - DD.MM.YYYY')
  );
  let arr: any[] = [];
  for (const [date, tasks] of Object.entries(group)) {
    arr.push(date == dayjs().format('ddd - DD.MM.YYYY') ? 'Today' : date);
    arr = [...arr, ..._flatten(tasks)];
  }
  return arr;
});

onBeforeMount(() => {
  if (isMonth.value == null) isMonth.value = false;
});
</script>

<style lang="scss" scoped>
.c-date {
  @extend .title-3;
  display: flex;
  justify-content: center;
  min-height: 30px;
  background-color: $primary-light-color;
  color: $primary-color;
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
