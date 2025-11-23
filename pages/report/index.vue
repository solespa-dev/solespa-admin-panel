<template>
  <ReportSectionTab v-model="sectionTabIndex" />
  <CHCard class="no-top-left-radius">
    <div class="h-100 overflow-hidden d-flex flex-column">
      <div class="c-card">
        <ReportSale v-if="sectionTabIndex == 0 && isAdmin" />
        <ReportPerformance v-if="sectionTabIndex == 1" />
        <ReportQualityCheck v-if="sectionTabIndex == 2" />
      </div>
    </div>
  </CHCard>
</template>

<style lang="scss" scoped>
.c-card {
  background-color: white;
  padding-top: 20px;
  flex: 1;
  width: 100%;
  overflow: hidden;
  border-top-right-radius: $primary-border-radius;
  border-bottom-left-radius: $primary-border-radius;
  border-bottom-right-radius: $primary-border-radius;
}
</style>

<script lang="ts" setup>
useHead({ title: 'Report' });

const user = useUser();
const isAdmin = computed(() => user.value?.role?.reportPermission == 'A');

const sectionTabIndex = ref(isAdmin ? 1 : 0);
</script>
