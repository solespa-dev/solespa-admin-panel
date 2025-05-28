<template>
  <ReportSectionTab v-model="sectionTabIndex" />
  <CHCard class="no-top-left-radius">
    <CHPage :pKey hide-header>
      <div class="h-100 overflow-hidden d-flex flex-column">
        <div class="c-card">
          <v-fade-transition>
            <ReportSale v-if="sectionTabIndex == 0" />
            <ReportPerformance v-if="sectionTabIndex == 1" />
          </v-fade-transition>
        </div>
      </div>
    </CHPage>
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

const { pKey } = usePage({ key: 'report' });

const sectionTabIndex = ref(0);
</script>
