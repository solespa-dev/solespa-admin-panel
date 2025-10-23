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
      <v-window-item class="tab-window" value="to-respond">
        <StaffPortalTaskToRespond></StaffPortalTaskToRespond>
      </v-window-item>
      <v-window-item class="tab-window" value="to-fulfill">
        <StaffPortalTaskToFulfill></StaffPortalTaskToFulfill>
      </v-window-item>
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
  { title: 'To Respond', value: 'to-respond' },
  { title: 'To Fulfill', value: 'to-fulfill' },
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

const route = useRoute();

watch(
  () => route.hash,
  x => {
    if (x) tab.value = route.hash.replace('#', '');
  },
  { immediate: true }
);

watch(
  () => tab.value,
  x => {
    if (route.hash != `#${x}`) navigateTo({ hash: `#${x}` });
  }
);
</script>

<style lang="scss" scoped>
.tab-window {
  height: 100%;
}
</style>
