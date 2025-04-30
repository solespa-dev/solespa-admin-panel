<template>
  <CHContainer width-free class="px-0 py-0 overflow-hidden h-100 c-list">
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
    <div v-else-if="!pending" class="list">
      <div
        v-for="task in _data"
        :class="[{ 'c-date': task.titleType }, task.titleType]"
      >
        <div v-if="task.titleType">{{ task.text }}</div>
        <slot v-else :task></slot>
      </div>
    </div>
  </CHContainer>
</template>

<script lang="ts" setup>
import type { StaffPortalTaskDTO, StaffPortalTUQCDTO } from '@stealzone/shared';

const props = defineProps({
  tasks: {
    type: Array as PropType<StaffPortalTaskDTO[] | StaffPortalTUQCDTO[] | null>,
    default: [],
  },
  status: String,
  groupBy: {
    type: String as PropType<
      keyof StaffPortalTUQCDTO | keyof StaffPortalTaskDTO
    >,
    default: 'estStartedAt',
  },
});

const dayjs = useDayjs();

const pending = computed(() => props.status == 'pending');

const _data = computed(() => {
  let [expressTasks, tasks] =
    _partition(props.tasks, (x: any) => x?.isExpress) ?? [];

  let arr: any[] = [];

  if (expressTasks?.length > 0)
    arr = [{ titleType: 'warning', text: 'Express' }, ...expressTasks];

  const [tasksOverdue, _tasks] = _partition(
    tasks,
    x => x?.dueDate && dayjs(x?.dueDate).diff(dayjs(), 'day') < 0
  );

  if (tasksOverdue?.length > 0) {
    arr.push({ titleType: 'error', text: 'Overdue' });
    arr = [...arr, ...tasksOverdue];
  }

  const group = _groupBy(_tasks, x =>
    dayjs(_get(x, props.groupBy)).format('ddd - DD.MM.YYYY')
  );

  for (const [date, t] of Object.entries(group)) {
    arr.push({
      titleType: 'normal',
      text: date == dayjs().format('ddd - DD.MM.YYYY') ? 'Today' : date,
    });
    arr = [
      ...arr,
      ..._orderBy(_flatten(t as any), x =>
        dayjs(_get(x, props.groupBy)).valueOf()
      ),
    ];
  }
  return arr;
});
</script>

<style lang="scss" scoped>
.c-date {
  @extend .title-3;
  display: flex;
  justify-content: center;
  min-height: 30px;
  align-items: center;
  line-height: 100%;
  position: sticky;
  top: 0;
  z-index: 1000;
}
// .item {
//   &:last-child {
//     .c-task-bar {
//       border-bottom: none;
//     }
//   }
// }
.c-list {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  .list {
    overflow: auto;
    display: flex;
    flex-direction: column;
    flex: 1;
    position: relative;
  }
}

.normal {
  background-color: $primary-light-color;
  color: $primary-color;
}

.warning {
  background-color: $warning-color;
  color: $warning-dark-color;
}

.error {
  background-color: $error-color;
  color: $error-dark-color;
}
</style>
