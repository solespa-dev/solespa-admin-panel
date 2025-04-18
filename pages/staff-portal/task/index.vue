<template>
  <StaffPortalPageHeader @refresh="() => refresh(true)">
    My Task
  </StaffPortalPageHeader>
  <StaffPortalPageBody>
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
      <StaffPortalTaskBlockTimeBar
        v-else-if="item.isBlockTime"
        :id="item.id"
        :task="item"
      />
      <StaffPortalTaskBar v-else :id="item.id" :task="item" />
    </div>
  </StaffPortalPageBody>
</template>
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
<script lang="ts" setup>
import type { StaffTaskDTO } from '@stealzone/shared';

useHead({ title: 'Staff Portal - Task' });
definePageMeta({ layout: 'staff-portal' });

const route = useRoute();
const dayjs = useDayjs();
const reg = useRefreshState('staff-task');
const { data, status, refresh } = useCachedGetFetch<StaffTaskDTO[]>(
  'staff-task/staff-portal',
  {
    query: { limit: -1, start: dayjs()?.startOf('date')?.toDate() },
    watch: [reg.state],
  } as FetchOptions<any>
);
const pending = computed(() => status.value == 'pending');

const _data = computed(() => {
  let d = data.value ?? [];
  if (route.hash == '#today')
    d = d?.filter(
      x =>
        dayjs(x.estStartedAt).format('ddd - DD.MM.YYYY') ==
        dayjs().format('ddd - DD.MM.YYYY')
    );
  else if (route.hash == '#pending') d = d?.filter(x => !x.startedAt);
  else if (route.hash == '#in-progress')
    d = d?.filter(x => x.startedAt && !x.completedAt);
  const group = _groupBy(d, x =>
    dayjs(x.estStartedAt).format('ddd - DD.MM.YYYY')
  );
  let arr: any[] = [];
  for (const [date, tasks] of Object.entries(group)) {
    arr.push(date == dayjs().format('ddd - DD.MM.YYYY') ? 'Today' : date);
    arr = [
      ...arr,
      ..._orderBy(_flatten(tasks), x => dayjs(x.estStartedAt).valueOf()),
    ];
  }
  return arr;
});
</script>
