<template>
  <div class="c-card">
    <div class="d-flex align-center gap-8">
      <div class="title-4">{{ props.title }}</div>
      <slot name="append"></slot>
    </div>
    <div
      :class="[
        'd-flex justify-end title-3',
        { 'error-value': props.valueErrorColor },
      ]"
    >
      {{ props.value }}
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  title: String,
  value: String,
  valueErrorColor: Boolean,
});
</script>

<style lang="scss" scoped>
.c-card {
  border-radius: $primary-border-radius;
  background-color: white;
  width: 100%;
  height: 100px;
  background-color: white;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 14px 16px;

  .title-4 {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .error-value {
    color: $error-color;
  }
}
</style>
