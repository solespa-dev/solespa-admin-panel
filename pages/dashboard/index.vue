<template>
  <CHPage :pKey hide-header>
    <div class="h-100 overflow-hidden d-flex flex-column">
      <DashboardSectionTab v-model="sectionTabIndex" />
      <div class="c-card">
        <v-fade-transition>
          <div
            class="d-flex h-100 pb-4 pt-4 pr-4"
            :style="`overflow-y: hidden; ${smAndDown ? 'flex-direction: column; padding-right: 0 !important;' : ''}`"
            v-if="sectionTabIndex == 0"
          >
            <DashboardTab
              v-model="tabIndex"
              v-if="!smAndDown"
              :pendingTotal="dashboardPending?.length"
              :inProgressTotal="dashboardInProgress?.length"
              :pendingTUTotal="dashboardPendingTU?.length"
              :pendingQCTotal="dashboardPendingQC?.length"
              :pendingCollectionTotal="dashboardPendingCollection?.length"
            />
            <CHCard
              :class="[
                'h-100 dashboard-card',
                { 'w-100': !smAndDown, 'mx-4': smAndDown },
              ]"
            >
              <div class="h-100 d-flex flex-column" style="overflow-y: hidden">
                <CHContainer
                  class="pb-0 d-flex justify-space-between"
                  width-free
                >
                  <h2 class="font-weight-semibold">Order Overview</h2>
                  <v-menu
                    location="bottom right"
                    style="z-index: 100 !important"
                  >
                    <template #activator="{ props }">
                      <v-btn icon size="36" variant="text" v-bind="props">
                        <Icon
                          name="material-symbols:settings-outline-rounded"
                          size="24"
                        />
                      </v-btn>
                    </template>
                    <CHCard>
                      <v-list>
                        <CHDialog>
                          <template #activator="{ props }">
                            <v-list-item v-bind="props">
                              <div class="d-flex align-center gap-8">
                                <Icon
                                  size="16"
                                  name="material-symbols:category-outline-rounded"
                                />
                                Set Cetegories
                              </div>
                            </v-list-item>
                          </template>
                          <CHCard> <DashboardCategorySetting /> </CHCard>
                        </CHDialog>
                      </v-list>
                    </CHCard>
                  </v-menu>
                </CHContainer>
                <CHContainer class="c-branch-list flex-fill pb-0" width-free>
                  <DashboardBranch
                    v-for="branch in data"
                    :branch="branch"
                    :status="status"
                    :dashboardPending
                    :dashboardInProgress
                    :dashboardPendingTU
                    :dashboardPendingQC
                    :dashboardPendingCollection
                  />
                </CHContainer>
              </div>
            </CHCard>
            <DashboardTab
              v-model="tabIndex"
              v-if="smAndDown"
              class="px-4"
              :pendingTotal="dashboardPending?.length"
              :inProgressTotal="dashboardInProgress?.length"
              :pendingTUTotal="dashboardPendingTU?.length"
              :pendingQCTotal="dashboardPendingQC?.length"
              :pendingCollectionTotal="dashboardPendingCollection?.length"
            />
          </div>
          <CHContainer class="analytics" v-else width-free>
            <DashboardAnalytics> </DashboardAnalytics>
          </CHContainer>
        </v-fade-transition>
      </div>
    </div>
  </CHPage>
</template>

<script lang="ts" setup>
useHead({ title: 'Dashboard' });

const { smAndDown } = useMediaQuery();

const sectionTabIndex = ref(0);
const tabIndex = ref(0);

const status = computed(() => {
  if (tabIndex.value == 0) return 'pending';
  if (tabIndex.value == 1) return 'progress';
  if (tabIndex.value == 2) return 'pending-tu';
  if (tabIndex.value == 3) return 'ready-to-qc';
  if (tabIndex.value == 4) return 'pending-collection';
});

const { pKey } = usePage({ key: 'dashboard' });

const reg = useRefreshState('branch');
const { data, refresh } = useCachedGetFetch(() => `/branch`, {
  watch: [reg.state],
});

type OrderItems = {
  id: number;
  no: string;
  serviceIds?: number[];
  date: Date;
  branchId: number;
}[];
const regOrderItem = useRefreshState('order-item');
const { data: dashboardPending } = useCachedGetFetch<OrderItems>(
  () => `/order-item/dashboard/pending`,
  { watch: [regOrderItem.state] }
);

const { data: dashboardInProgress } = useCachedGetFetch<OrderItems>(
  () => `/order-item/dashboard/in-progress`,
  { watch: [regOrderItem.state] }
);

const { data: dashboardPendingTU } = useCachedGetFetch<OrderItems>(
  () => `/order-item/dashboard/pending-tu`,
  { watch: [regOrderItem.state] }
);

const { data: dashboardPendingQC } = useCachedGetFetch<OrderItems>(
  () => `/order-item/dashboard/pending-qc`,
  { watch: [regOrderItem.state] }
);

const { data: dashboardPendingCollection } = useCachedGetFetch<OrderItems>(
  () => `/order-item/dashboard/pending-collection`,
  { watch: [regOrderItem.state] }
);
</script>

<style lang="scss" scoped>
.c-branch-list {
  display: flex;
  gap: 20px;
  overflow-y: hidden;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
}

.dashboard-card {
  background-color: $grey-color;
  border: 1px solid $primary-border-color;
  padding-bottom: 1px;
}

.analytics {
  overflow-y: auto;
  height: 100%;
  height: 100%;
  .analytics-list {
    display: grid;
    height: fit-content;
    width: 100%;
    grid-template-columns: 1fr;
    gap: 10px;
    @media screen and (min-width: $sm) {
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }
    @media screen and (min-width: $xl) {
      grid-template-columns: 1fr 1fr 1fr;
      gap: 15px;
    }
  }
}
.c-card {
  background-color: white;

  flex: 1;
  width: 100%;
  overflow: hidden;
  border-top-right-radius: $primary-border-radius;
  border-bottom-left-radius: $primary-border-radius;
  border-bottom-right-radius: $primary-border-radius;
}
</style>
