<template>
  <div class="c-order-list">
    <div class="d-flex justify-space-between header">
      <div class="subtitle-1">{{ props.branch?.name }}</div>
      <div class="title-2">{{ number }}</div>
    </div>
    <!-- <div class="c-list" v-if="props.status == 'progress'">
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
    </div> -->
    <!-- <div class="c-list" v-else-if="props.status == 'pending'">
        <DashboardOrderBar v-for="order in data" :order="order" :type="type" />
      </div> -->

    <div class="c-list" v-if="props.status == 'progress'">
      <DashboardCategory
        :items="_dashboardInProgress"
        v-model="selectedCategory"
      />
      <CoreDateGrouper
        :items="_dashboardInProgressFiltered"
        group-by="date"
        label="In Progress Task Scheduled On:"
        bgColor="rgb(239, 237, 238)"
      >
        <template v-slot="{ item }">
          <DashboardOrderItemBar :orderItem="item" :type="type" />
        </template>
      </CoreDateGrouper>
    </div>
    <div class="c-list" v-else-if="props.status == 'pending-tu'">
      <CoreDateGrouper
        :items="_dashboardPendingTUFiltered"
        group-by="date"
        label="Ready Touch-up On:"
        bgColor="rgb(239, 237, 238)"
      >
        <template v-slot="{ item }">
          <DashboardOrderItemBar :orderItem="item" :type="type" />
        </template>
      </CoreDateGrouper>
    </div>
    <div class="c-list" v-else-if="props.status == 'ready-to-qc'">
      <CoreDateGrouper
        :items="_dashboardPendingQCFiltered"
        group-by="date"
        label="Ready QC On:"
        bgColor="rgb(239, 237, 238)"
      >
        <template v-slot="{ item }">
          <DashboardOrderItemBar :orderItem="item" :type="type" />
        </template>
      </CoreDateGrouper>
    </div>
    <div class="c-list" v-else-if="props.status == 'pending-collection'">
      <CoreDateGrouper
        :items="_dashboardPendingCollectionFiltered"
        group-by="date"
        label="Ready Collection On:"
        bgColor="rgb(239, 237, 238)"
      >
        <template v-slot="{ item }">
          <DashboardOrderBar :order="item" :type="type" />
        </template>
      </CoreDateGrouper>
    </div>

    <div class="c-list" v-else>
      <DashboardCategory
        :items="_dashboardPending"
        v-model="selectedCategory"
      />
      <CoreDateGrouper
        :items="_dashboardPendingFiltered"
        group-by="date"
        label="Scheduled On:"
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
    overflow: auto;
    display: flex;
    flex-direction: column;
    .list-body {
      overflow: auto;
    }
  }
}
</style>
<script setup lang="ts">
type OrderItems = {
  id: number;
  no: string;
  serviceIds?: number[];
  date: Date;
  branchId: number;
}[];

const props = defineProps({
  branch: Object,
  status: { type: String, default: 'pending' },
  dashboardPending: { type: Array as PropType<OrderItems | null>, default: [] },
  dashboardInProgress: {
    type: Array as PropType<OrderItems | null>,
    default: [],
  },
  dashboardPendingTU: {
    type: Array as PropType<OrderItems | null>,
    default: [],
  },
  dashboardPendingQC: {
    type: Array as PropType<OrderItems | null>,
    default: [],
  },
  dashboardPendingCollection: {
    type: Array as PropType<OrderItems | null>,
    default: [],
  },
});

const selectedCategory = ref<number[]>([]);

const _dashboardPending = computed(() =>
  props.dashboardPending?.filter(x => x.branchId == props.branch?.id)
);
const _dashboardInProgress = computed(() =>
  props.dashboardInProgress?.filter(x => x.branchId == props.branch?.id)
);
const _dashboardPendingTU = computed(() =>
  props.dashboardPendingTU?.filter(x => x.branchId == props.branch?.id)
);
const _dashboardPendingQC = computed(() =>
  props.dashboardPendingQC?.filter(x => x.branchId == props.branch?.id)
);
const _dashboardPendingCollection = computed(() =>
  props.dashboardPendingCollection?.filter(x => x.branchId == props.branch?.id)
);

const _dashboardPendingFiltered = computed(() =>
  props.dashboardPending?.filter(x =>
    _isEmpty(selectedCategory.value)
      ? true
      : x.serviceIds?.some(y => selectedCategory.value.includes(y))
  )
);
const _dashboardInProgressFiltered = computed(() =>
  props.dashboardInProgress?.filter(x =>
    _isEmpty(selectedCategory.value)
      ? true
      : x.serviceIds?.some(y => selectedCategory.value.includes(y))
  )
);
const _dashboardPendingTUFiltered = computed(() =>
  props.dashboardPendingTU?.filter(x =>
    _isEmpty(selectedCategory.value)
      ? true
      : x.serviceIds?.some(y => selectedCategory.value.includes(y))
  )
);
const _dashboardPendingQCFiltered = computed(() =>
  props.dashboardPendingQC?.filter(x =>
    _isEmpty(selectedCategory.value)
      ? true
      : x.serviceIds?.some(y => selectedCategory.value.includes(y))
  )
);
const _dashboardPendingCollectionFiltered = computed(() =>
  props.dashboardPendingCollection?.filter(x =>
    _isEmpty(selectedCategory.value)
      ? true
      : x.serviceIds?.some(y => selectedCategory.value.includes(y))
  )
);

const type = computed(() => {
  if (props.status == 'pending') return 'grey';
  if (props.status == 'progress') return 'warning';
  if (props.status == 'pending-tu') return 'info';
  if (props.status == 'ready-to-qc') return 'primary';
});

const number = computed(() => {
  if (props.status == 'pending') return _dashboardPending.value?.length;
  if (props.status == 'progress') return _dashboardInProgress.value?.length;
  if (props.status == 'pending-tu') return _dashboardPendingTU.value?.length;
  if (props.status == 'ready-to-qc') return _dashboardPendingQC.value?.length;
  if (props.status == 'pending-collection')
    return _dashboardPendingCollection.value?.length;
});
</script>
