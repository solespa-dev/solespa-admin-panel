<template>
  <div class="c-vertical-list">
    <div
      v-for="(item, i) in props.items"
      :class="['item', { 'item-active': value === i }]"
      v-ripple
      @click="value = i"
    >
      <div class="text-body-1 font-weight-semibold">{{ item.name }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ItemCategoryDTO } from '@stealzone/shared';

const props = defineProps({
  items: { type: Array as PropType<ItemCategoryDTO[]>, default: [] },
});
const value = defineModel('modelValue');
</script>

<style lang="scss" scoped>
.c-vertical-list {
  display: flex;
  min-width: 140px;
  width: fit-content;
  
  height: 100%;
  gap: 15px;
  // padding: 0 15px;
  overflow-x: auto;
  // border-bottom: 1px solid $grey-color;

  @media screen and (min-width: $sm) {
    flex-direction: column;
    border-right: 1px solid $grey-color;
    padding-right: 15px;
  }
  .item {
    background-color: white;
    border-radius: 16px;
    padding: 8px 20px;
    display: flex;
    justify-content: center;
    background-color: $grey-color;
    cursor: pointer;
    white-space: nowrap;
    .label {
      @extend .title-3;
    }
    .icon {
    }
  }
  .item-active {
    background-color: $primary-color;
    color: white;
  }
}
</style>
