<template>
  <div class="card" :style="{ backgroundColor: props.color }">
    <div class="d-flex justify-space-between">
      <div class="c-icon">
        <slot></slot>
      </div>
      <div class="title-1">{{ props.value }}</div>
    </div>
    <div class="body-2">{{ props.title }}</div>
  </div>
</template>

<style lang="scss" scoped>
.card {
  background-color: $primary-light-color;
  border-radius: 12px;
  padding: 10px 12px;
  text-align: end;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  .body-2 {
    color: black !important;
    white-space: nowrap;
  }
}
</style>

<script setup lang="ts">
const props = defineProps({
  title: String,
  value: [String, Number],
  color: String,
});
</script>
