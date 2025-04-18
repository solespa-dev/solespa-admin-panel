<template>
  <div class="c-profile-list-item">
    <div class="label" :style="{ width: `${props.width}px` }">{{ label }}</div>
    <div class="value"><slot></slot></div>
  </div>
</template>
<style lang="scss" scoped>
.c-profile-list-item {
  display: flex;
  gap: 15px;
  align-items: center;
  justify-content: space-between;
  .label {
    @extend .body-4;
  }
  .value {
    @extend .body-2;
  }
}
</style>
<script setup lang="ts">
const props = defineProps({ label: String, width: { default: 100 } });
</script>
