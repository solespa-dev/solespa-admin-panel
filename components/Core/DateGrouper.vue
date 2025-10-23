<template>
  <div class="c-body">
    <div class="body" :style="{ backgroundColor: props.bgColor }">
      <div
        v-for="item in data"
        :key="_isString(item) ? item : item?.id"
        :class="['item', { 'c-date': _isString(item) }]"
        :style="{ backgroundColor: props.bgColor }"
      >
        <div v-if="_isString(item)" style="white-space: nowrap">
          <span class="body-2 mr-2">{{ props.label }}</span>
          {{ item }}
        </div>
        <slot v-else :item="item"></slot>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  items: { type: [Array, null], default: [] },
  groupBy: { type: String, required: true },
  label: String,
  bgColor: String,
  transform: { type: Function, default: (x: any) => x },
  sortDirection: { type: String as PropType<'asc' | 'desc'>, default: 'asc' },
  subOrderBy: String,
});

const dayjs = useDayjs();

const data = computed(() => {
  const sortedItem = _orderBy(
    props.items,
    x => dayjs(props.transform(_get(x, props.groupBy))).valueOf(),
    props.sortDirection
  );
  const group = _groupBy(sortedItem ?? [], x =>
    dayjs(props.transform(_get(x, props.groupBy))).format('DD.MM.YYYY')
  );

  let arr: any[] = [];
  for (const [date, tasks] of Object.entries(group)) {
    arr.push(date == dayjs().format('DD.MM.YYYY') ? 'Today' : date);
    let _tasks = _flatten(tasks);
    if (props.subOrderBy) {
      _tasks = _orderBy(_tasks, props.subOrderBy, 'asc');
    }
    arr = [...arr, ..._tasks];
  }
  return arr;
});
</script>

<style lang="scss" scoped>
.c-body {
  flex: 1;
  overflow: hidden;
  min-height: 500px;
  .body {
    height: 100%;
    background-color: white;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    scroll-behavior: smooth;
    position: relative;
    padding-bottom: 20px;
  }
}
.c-date {
  @extend .subtitle-2;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  background-color: white;
  padding: 4px 12px;
  line-height: 100%;
  position: sticky;
  top: 0;
  z-index: 1000;
  &::after {
    content: '';
    margin-left: 8px;
    width: 100%;
    height: 1px;
    background-color: $grey-color;
  }
}
.item {
  margin-bottom: 12px;
  &:last-child {
    margin-bottom: 0;
  }
}
</style>
