<template>
  <v-tabs
    v-model="value"
    color="primary"
    density="compact"
    center-active
    hide-slider
  >
    <v-tab
      v-for="(tab, index) in tabs"
      :key="index"
      :value="tab.value"
      variant="flat"
      base-color="transparent"
      :class="[
        'text-capitalize text-body-2 task-innter-tab',
        { 'ml-4': index == 0, 'mr-4': index == tabs.length - 1 },
      ]"
    >
      <div class="d-flex gap-8 align-center">
        <div>{{ tab.title }}</div>
        <div v-if="tab.amount" class="badge">{{ tab.amount }}</div>
      </div>
    </v-tab>
  </v-tabs>
</template>

<script lang="ts" setup>
const props = defineProps({
  tabs: {
    type: Array as PropType<
      { title: string; value: string; amount?: number }[]
    >,
    default: [],
  },
});

const value = defineModel();
</script>

<style lang="scss" scoped>
.task-innter-tab {
  border-radius: 12px !important;
}

.badge {
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  background-color: #f44336;
  border-radius: 150px;
  padding: 3px 4px;
  min-height: 14px;
  min-width: 16px;
  color: white;
  font-size: 10px;
  line-height: 100%;
  // font-family: monospace !important;
}
</style>
