<template>
  <StaffPortalPageHeader> Order Planner </StaffPortalPageHeader>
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
    <v-tabs-window v-model="tab" class="h-100 overflow-auto">
      <v-tabs-window-item class="tab-window" value="history">
        <StaffPortalOrderPlannerHistory></StaffPortalOrderPlannerHistory>
      </v-tabs-window-item>
      <v-tabs-window-item class="tab-window" value="estimator">
        <StaffPortalOrderPlannerEstimator></StaffPortalOrderPlannerEstimator>
      </v-tabs-window-item>
    </v-tabs-window>
  </StaffPortalPageBody>
</template>

<script lang="ts" setup>
useHead({ title: 'Staff Portal - Order Planner' });
definePageMeta({ layout: 'staff-portal' });

const tab = useState('order-planner-tab', () => 'history');
const tabs = [
  { title: 'History', value: 'history' },
  { title: 'Estimator', value: 'estimator' },
];

const { order, reset } = usePOS(true);

onBeforeUnmount(() => {
  reset();
});
</script>

<style lang="scss" scoped>
.tab-window {
  height: 100%;
}
</style>
