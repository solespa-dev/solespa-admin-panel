<template>
  <div class="c-action-bar">
    <div>
      <div class="title-3">{{ label }}</div>
      <div class="body-2" v-if="!hideDescription">{{ description }}</div>
    </div>
    <div class="c-action-button">
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps({
  label: { default: 'Action' },
  description: { default: 'This action is not undoable' },
  hideDescription: Boolean,
});
</script>

<style lang="scss" scoped>
.c-action-bar {
  display: flex;
  gap: 12px;
  background-color: $grey-color;
  border-radius: $secondary-border-radius;
  align-items: center;
  justify-content: space-between;
  padding: 20px 18px;

  @media screen and (min-width: $sm) {
    padding: 24px 28px;
  }
  .c-action-button {
    display: flex;
    gap: 8px;
  }
}
</style>
