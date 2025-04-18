<template>
  <div class="c-order-list">
    <div class="d-flex justify-space-between header">
      <div class="subtitle-1">{{ props.branch?.name }}</div>
      <div class="title-2">{{ number }}</div>
    </div>
    <div class="c-list" v-if="props.status == 'progress'">
      <div class="list-body">
        <div v-for="[id, task] in Object.entries(staffTaskGroupByStaff)">
          <div class="title-3 mb-2">{{ task[0]?.staff?.name }}</div>
          <div class="c-list">
            <CoreDateGrouper
              :items="task"
              group-by="estStartedAt"
              label="Scheduled On:"
              bgColor="rgb(239, 237, 238)"
            >
              <template v-slot="{ item }">
                <DashboardStaffTaskBar :task="item" />
              </template>
            </CoreDateGrouper>
          </div>
        </div>
      </div>
    </div>
    <!-- <div class="c-list" v-else-if="props.status == 'pending'">
        <DashboardOrderBar v-for="order in data" :order="order" :type="type" />
      </div> -->
    <div class="c-list" v-else-if="props.status == 'ready-to-qc'">
      <CoreDateGrouper
        :items="data"
        group-by="lastTouchedUpAt"
        label="Ready For QC:"
        bgColor="rgb(239, 237, 238)"
      >
        <template v-slot="{ item }">
          <DashboardOrderItemBar :orderItem="item" :type="type" />
        </template>
      </CoreDateGrouper>
    </div>
    <div class="c-list" v-else-if="props.status == 'pending-collection'">
      <CoreDateGrouper
        :items="data"
        group-by="readyForCollectAt"
        label="Ready For Collect:"
        bgColor="rgb(239, 237, 238)"
      >
        <template v-slot="{ item }">
          <DashboardOrderBar :order="item" :type="type" />
        </template>
      </CoreDateGrouper>
    </div>

    <div class="c-list" v-else>
      <CoreDateGrouper
        :items="data"
        group-by="estimatedStartDate"
        label="Est. Start At:"
        bgColor="rgb(239, 237, 238)"
      >
        <template v-slot="{ item }">
          <DashboardOrderItemBar :orderItem="item" :type="type" />
        </template>
      </CoreDateGrouper>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.c-order-list {
  display: flex;
  flex-direction: column;
  width: 100%;
  border-right: 1px solid $grey-color;
  height: 100%;
  overflow: hidden;
  min-width: 80dvw;
  scroll-snap-align: center;
  @media screen and (min-width: $sm) {
    min-width: 42dvw;
  }
  &:last-child {
    border-right: none;
  }
  .header {
    margin-bottom: 10px;
    .subtitle-1 {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 30dvw;
      @media screen and (min-width: $sm) {
        max-width: 20dvw;
      }
    }
  }
  .c-list {
    flex: 1;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    .list-body {
      overflow: auto;
    }
  }
}
</style>
<script setup lang="ts">
const props = defineProps({
  branch: Object,
  status: { type: String, default: 'pending' },
});

const reg = useRefreshState(['order-item', 'staff-task']);
const path = computed(() => {
  if (props.status == 'progress')
    return `/staff-task/branch/${props.branch?.id}/in-progress`;
  if (props.status == 'pending-collection')
    return `/order/branch/${props.branch?.id}/pending-collection`;
  return `/order-item/branch/${props.branch?.id}/${props.status}`;
});
const { data, refresh } = useCachedGetFetch(() => path.value, {
  watch: [reg.state, path],
});

const type = computed(() => {
  if (props.status == 'pending') return 'error';
  if (props.status == 'progress') return 'warning';
  if (props.status == 'ready-to-qc') return 'primary';
});

const staffTaskGroupByStaff = computed(() => {
  return props.status == 'progress'
    ? _groupBy(data.value, x => x?.staff?.id)
    : {};
});

const number = computed(() => data.value?.length ?? '-');
</script>
