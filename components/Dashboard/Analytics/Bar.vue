<template>
  <div class="c-analytics-bar">
    <div class="header">
      <div class="d-flex align-center gap-12">
        <div class="title-3">{{ props.title }}</div>
        <slot name="append"></slot>
      </div>
      <div class="d-flex align-center gap-12">
        <!-- <div class="body-2">Total:</div> -->
        <div :class="['title-3', { 'total-error': props.totalErrorColor }]">
          {{ props.total }}
        </div>
      </div>
    </div>
    <div class="c-body">
      <div class="body">
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  title: String,
  total: String,
  totalErrorColor: Boolean,
});
</script>

<style lang="scss" scoped>
.c-analytics-bar {
  background-color: $grey-color;
  border-radius: $primary-border-radius;
  padding: 12px 0;
  @media screen and (min-width: $xs) {
    padding: 14px 0;
  }
  @media screen and (min-width: $sm) {
    padding: 16px 0;
  }
  .header {
    margin-bottom: 10px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 14px;
    @media screen and (min-width: $xs) {
      padding: 0 18px;
    }
    @media screen and (min-width: $sm) {
      padding: 0 24px;
    }
    .total-error {
      color: $error-color;
    }
  }
  .c-body {
    width: 100%;
    .body {
      display: grid;
      width: 100%;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      padding: 0 14px;
      @media screen and (min-width: $xs) {
        padding: 0 18px;
      }
      @media screen and (min-width: $sm) {
        padding: 0 24px;
      }
    }
  }
}
</style>
