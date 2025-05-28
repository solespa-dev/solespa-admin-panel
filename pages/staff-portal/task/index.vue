<template>
  <StaffPortalPageHeader @refresh="() => refresh(true)">
    My Task
  </StaffPortalPageHeader>
  <CHContainer class="pt-0 px-0" width-free>
    <v-tabs v-model="tab" color="primary" density="comfortable" center-active>
      <v-tab
        v-for="(tab, index) in tabs"
        :value="tab.value"
        variant="flat"
        rounded="lg"
        base-color="transparent"
        :class="[
          'text-capitalize text-body-2 text-white',
          { 'ml-4': index == 0, 'mr-4': index == tabs.length - 1 },
        ]"
      >
        {{ tab.title }}
      </v-tab>
    </v-tabs>
  </CHContainer>
  <StaffPortalPageBody>
    <!-- <div class="body-2 d-flex justify-center align-center h-100" v-if="pending">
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
    </div> -->
    <v-window v-model="tab" class="h-100" continuous>
      <v-window-item class="tab-window" value="to-arrange">
        <StaffPortalTaskToArrange></StaffPortalTaskToArrange>
      </v-window-item>
      <!-- <v-window-item class="tab-window" value="to-respond">
        <StaffPortalTaskToRespond></StaffPortalTaskToRespond>
      </v-window-item>
      <v-window-item class="tab-window" value="to-fulfill">
        <StaffPortalTaskToFulfill></StaffPortalTaskToFulfill>
      </v-window-item> -->
      <v-window-item class="tab-window" value="to-do">
        <StaffPortalTaskToDo></StaffPortalTaskToDo>
      </v-window-item>
      <v-window-item class="tab-window" value="to-touch-up">
        <StaffPortalTaskToTouchUp></StaffPortalTaskToTouchUp>
      </v-window-item>
      <v-window-item class="tab-window" value="quality-check">
        <StaffPortalTaskQualityCheck></StaffPortalTaskQualityCheck>
      </v-window-item>
      <v-window-item class="tab-window" value="pending">
        <StaffPortalTaskPending></StaffPortalTaskPending>
      </v-window-item>
      <v-window-item class="tab-window" value="completed">
        <StaffPortalTaskCompleted></StaffPortalTaskCompleted>
      </v-window-item>
      <v-window-item class="tab-window" value="return">
        <StaffPortalTaskReturn></StaffPortalTaskReturn>
      </v-window-item>
    </v-window>
  </StaffPortalPageBody>
</template>

<script lang="ts" setup>
import type { StaffTaskDTO } from '@stealzone/shared';

useHead({ title: 'Staff Portal - Task' });
definePageMeta({ layout: 'staff-portal' });

const tab = useState('task-tab', () => 'to-do');
const tabs = [
  { title: 'To Arrange', value: 'to-arrange' },
  // { title: 'To Respond', value: 'to-respond' },
  // { title: 'To Fulfill', value: 'to-fulfill' },
  { title: 'To Do', value: 'to-do' },
  { title: 'To Touch Up', value: 'to-touch-up' },
  { title: 'Quality Check', value: 'quality-check' },
  { title: 'Pending', value: 'pending' },
  { title: 'Completed', value: 'completed' },
  { title: 'Return', value: 'return' },
];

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

const route = useRoute();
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

<style lang="scss" scoped>
.tab-window {
  height: 100%;
}
</style>
