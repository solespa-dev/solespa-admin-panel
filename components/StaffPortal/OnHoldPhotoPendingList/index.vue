<template>
  <CHCard class="c-dashboard-dialog">
    <CHContainer class="bg-primary">
      <div class="font-weight-semibold text-body-1 text-white">
        On Hold Photo
      </div>
    </CHContainer>
    <CHContainer v-if="_isEmpty(data)" class="text-disabled text-body-1 my-2">
      Empty
    </CHContainer>
    <div v-else class="list">
      <div
        v-for="item in _data"
        :class="[{ 'c-date': item.titleType }, item.titleType]"
      >
        <div v-if="item.titleType">{{ item.text }}</div>
        <StaffPortalOnHoldPhotoPendingListItem v-else :onHold="item" />
      </div>
    </div>
  </CHCard>
</template>

<script lang="ts" setup>
import type { OnHoldDTO } from '@stealzone/shared';

const onHoldImageReg = useRefreshState('on-hold');
const { data } = useCachedGetFetch<OnHoldDTO[]>(
  () => `/on-hold/pending-photo`,
  {
    watch: [onHoldImageReg.state],
    query: {
      search: JSON.stringify(''),
      filter: { orderItem: { order: { branch: { id: 1 } } } },
    },
  }
);

const dayjs = useDayjs();

const _data = computed(() => {
  const group = _groupBy(data.value, x =>
    dayjs(x.createdAt).format('DD.MM.YYYY')
  );

  let arr: any[] = [];

  for (const [no, t] of Object.entries(group)) {
    arr.push({ titleType: 'normal', text: no });
    arr = [...arr, ..._flatten(t as OnHoldDTO[])];
  }

  return arr;
});
</script>

<style lang="scss">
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

.normal {
  background-color: $primary-light-color;
  color: $primary-color;
}

.c-dashboard-dialog {
  .c-dialog-body {
    padding: 0 !important;
    padding-bottom: 20px !important;
    .dialog-body {
      &:last-child {
        .c-task-bar {
          border-bottom: 0;
        }
      }
    }
  }
}
</style>
