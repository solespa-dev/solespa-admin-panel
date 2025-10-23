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
      v-else-if="!pending && _isEmpty(items)"
    >
      Empty
    </div>
    <div v-else-if="!pending" class="list">
      <div
        v-for="item in _data"
        :class="[
          { 'c-date': item.titleType },
          item.titleType,
          {
            pending: item.text == 'P ',
            warning: item.text == 'IP',
            touchup: item.text == 'TU',
          },
        ]"
      >
        <div v-if="item.titleType">{{ toLabel(item.text) }}</div>
        <slot v-else :item></slot>
      </div>
    </div>
  </CHContainer>
</template>

<script lang="ts" setup>
import type { OrderItemDTO } from '@stealzone/shared';

const props = defineProps({
  items: {
    type: Array as PropType<OrderItemDTO[] | null>,
    default: [],
  },
  status: String,
});

const pending = computed(() => props.status == 'pending');

const _data = computed(() => {
  const group = _groupBy(props.items, x => x.status);

  let arr: any[] = [];

  for (const [no, t] of Object.entries(group)) {
    arr.push({ titleType: 'normal', text: no });
    arr = [...arr, ..._flatten(t as OrderItemDTO[])];
  }

  return arr;
});

const toLabel = (status: string) => {
  if (status == 'P ') return 'Pending';
  if (status == 'IP') return 'In Progress';
  if (status == 'TU') return 'Pending Touch Up';
  if (status == 'PQ') return 'Pending Quality Check';
};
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

.pending {
  background-color: $grey-color;
  color: $grey-dark-color;
}

.touchup {
  color: $info-color;
  background-color: #cfe9ff;
}
</style>
